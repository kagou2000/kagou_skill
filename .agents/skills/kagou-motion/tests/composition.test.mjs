import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const bundle = path.join(root, "assets/hyperframes");
const legacy = path.resolve(root, "../kagou-capcut-motion");
const hasLegacy = fs.existsSync(path.join(legacy, "AGENTS.md"));
const bash = process.env.BASH_EXE || (process.platform === "win32" ? "C:/Program Files/Git/bin/bash.exe" : "bash");
const run = (cmd, args, options = {}) => execFileSync(cmd, args, { encoding: "utf8", ...options });
const json = file => JSON.parse(fs.readFileSync(file, "utf8"));
const write = (file, data) => fs.writeFileSync(file, JSON.stringify(data));
const sample = (name, skill = root) => json(path.join(skill, "examples", name + ".example.json"));
const withDefaultFont = text => text.replaceAll("Smiley Sans", "DouyinSans")
  .replaceAll("得意黑", "抖音美好体").replaceAll("smiley-sans-oblique.woff2", "DouyinSansBold.ttf")
  .replaceAll('DouyinSansBold.ttf") format("woff2")', 'DouyinSansBold.ttf") format("truetype")')
  .replaceAll("`fonts/DouyinSansBold.ttf` — a properly licensed display font file.",
    "`fonts/DouyinSansBold.ttf` — included with the template for motion text and captions.");
const readText = file => fs.readFileSync(file, "utf8").replaceAll("\r\n", "\n");
const deepShadow = {
  xPx: 0, yPx: 7, blurPx: 12, color: "rgba(0, 0, 0, 0.90)",
  near: { xPx: 0, yPx: 2, blurPx: 3, color: "rgba(0, 0, 0, 0.60)" }
};
const cssShadow = "0px 7px 12px rgba(0, 0, 0, 0.90), 0px 2px 3px rgba(0, 0, 0, 0.60)";
const legacyCssShadow = "0px 9px 21px rgba(0, 0, 0, 0.76)";
const rootTemp = t => {
  const parent = fs.realpathSync(os.tmpdir());
  const job = fs.mkdtempSync(path.join(parent, "kagou-motion-parity-"));
  t.after(() => {
    const real = fs.realpathSync(job);
    assert.equal(path.dirname(real), parent);
    assert.ok(path.basename(real).startsWith("kagou-motion-parity-"));
    fs.rmSync(real, { recursive: true });
  });
  return job;
};
const script = (dir, name, ...args) => run(process.execPath, [path.join(dir, name + ".mjs"), ...args]);

test("keep legacy parity outside the approved font and subtitle paint", {
  skip: !hasLegacy && "Requires the original sibling kagou-capcut-motion checkout"
}, () => {
  function same(a, b) {
    const rel = path.relative(root, b).replaceAll("\\", "/");
    if (["assets/hyperframes/caption.css", "assets/hyperframes/scripts/install-captions.mjs"].includes(rel)) return;
    if (["assets/design-system.default.json", "examples/captions.approved-semantic.example.json"].includes(rel)) {
      const expected = JSON.parse(withDefaultFont(readText(a)));
      (expected.captions ?? expected.style).shadow = deepShadow;
      assert.deepEqual(json(b), expected, rel);
      return;
    }
    if (fs.statSync(a).isDirectory()) {
      for (const file of fs.readdirSync(a)) same(path.join(a, file), path.join(b, file));
    } else if (!b.split(path.sep).includes("gold-standard") && /\.(json|html|css|md)$/.test(b)) {
      assert.equal(readText(b), withDefaultFont(readText(a)), path.relative(root, b));
    } else assert.deepEqual(fs.readFileSync(b), fs.readFileSync(a), path.relative(root, b));
  }
  for (const n of fs.readdirSync(path.join(legacy, "scripts")).filter(n =>
    (n.endsWith(".mjs") && !n.startsWith("test-")) || n === "check-font.sh")) {
    same(path.join(legacy, "scripts", n), path.join(bundle, "scripts", n));
  }
  for (const n of ["config","schemas","templates/job"]) same(path.join(legacy,n),path.join(bundle,n));
  for (const n of fs.readdirSync(path.join(legacy,"templates/hyperframes")).filter(n => n !== "package.json"))
    same(path.join(legacy,"templates/hyperframes",n),path.join(bundle,n));
  assert.deepEqual(json(path.join(bundle,"package.json")).devDependencies,
    json(path.join(legacy,"templates/hyperframes/package.json")).devDependencies);
  same(path.join(legacy,"recipes"),path.join(root,"assets/recipes"));
  same(path.join(legacy,"assets/design-system.default.json"),path.join(root,"assets/design-system.default.json"));
  same(path.join(legacy,"examples"),path.join(root,"examples"));
  for (const n of ["postproduction","caption-modes","subtitle-segmentation-standard","subtitle-mg-standard",
    "visual-language","density-and-layout","quality-gates","state-machine"])
    same(path.join(legacy,"docs",n+".md"),path.join(root,"references",n+".md"));
  const contract = readText(path.join(legacy,"AGENTS.md"));
  assert.equal(readText(path.join(root,"references/motion-contract.md")),
    withDefaultFont(contract.slice(contract.indexOf("### 5. Semantic beat map"),contract.indexOf("## Failure policy"))));
});

test("word exits match old job examples, offsets and end-of-video clipping", async () => {
  const engine = await import(pathToFileURL(path.join(bundle,"scripts/motion-window-utils.mjs")));
  const map = sample("beat-map"), transcript = sample("transcript");
  if (hasLegacy) {
    const baseline = await import(pathToFileURL(path.join(legacy,"scripts/motion-window-utils.mjs")));
    for (const beat of map.beats) for (const offset of [0, 3, 8]) {
      const b = { ...beat, exitAnchorOffsetFrames: offset };
      assert.deepEqual(engine.resolveBeatRenderWindow(b, map, engine.transcriptWordsById(transcript)),
        baseline.resolveBeatRenderWindow(b, map, baseline.transcriptWordsById(transcript)));
    }
  }
  const first = engine.resolveBeatRenderWindow(map.beats[0], map, engine.transcriptWordsById(transcript));
  assert.equal(first.exitStartTime, 1.5);
  assert.equal(first.end, 1.766667);
});

test("new locked job installs actual interval adapter without changing word timing", async t => {
  const temp = rootTemp(t), job = path.join(temp, "job with spaces"), source = path.join(temp,"locked.mp4");
  run("ffmpeg", ["-v","error","-f","lavfi","-i","color=c=blue:s=160x96:r=25:d=1",
    "-f","lavfi","-i","sine=frequency=440:duration=1","-shortest","-c:v","libx264","-c:a","aac",source]);
  const args = [path.join(root,"scripts/new-job.sh"),job,source,"review","","interval"].map(s => s.replaceAll("\\","/"));
  run(bash,args);
  const hf = path.join(job, "hyperframes"), design = path.join(job, "state/design-system.json");
  const { typography, captions } = json(design);
  assert.equal(typography.displayFamily, "DouyinSans");
  assert.equal(captions.fontFamily, typography.displayFamily);
  assert.equal(captions.fontAsset, typography.fontAsset);
  const font = fs.readFileSync(path.join(hf, typography.fontAsset));
  assert.equal(createHash("sha256").update(font).digest("hex"), "fbecfacdfac33982774e301073a8d357a09c698cd3134bb6ddec0f5bfc268fa1");
  run(bash, [path.join(hf, "scripts/check-font.sh"), hf, design].map(s => s.replaceAll("\\","/")));
  const wf = json(path.join(job,"state/workflow.json"));
  assert.equal(wf.sourceMediaRole,"locked-roughcut");
  assert.equal(wf.gates["rough-cut-review"].status,"not-applicable");
  assert.equal(wf.captionModeSource,"default");
  assert.deepEqual(json(path.join(job,"state/trim-plan.json")).remove,[]);
  assert.deepEqual(fs.readFileSync(source),fs.readFileSync(path.join(job,"hyperframes/assets/input-video.mp4")));
  const tools = path.join(job,"hyperframes/scripts");
  const engine = await import(pathToFileURL(path.join(tools,"motion-window-utils.mjs")));
  const map = { fps:25,duration:1 }, beat={id:"arrow",start:0.2,end:0.8,exitFrames:2};
  const anchors=engine.transcriptWordsById({segments:[{id:"s1",start:0.25,end:0.75,words:[{start:0.3,end:0.6}]}]});
  for (const timingSource of ["timecode","visual"]) {
    const window = engine.resolveBeatRenderWindow({...beat,timingSource},map,anchors);
    assert.equal(window.end,0.8);
    assert.equal(window.exitStartTime,0.8-2/25);
  }
  const phrase={entryAnchorPhraseId:"s1",exitAnchorPhraseId:"s1"};
  const p=engine.resolveBeatRenderWindow({...beat,...phrase},map,anchors);
  assert.deepEqual([p.entryAnchorTime,p.exitAnchorTime,p.exitStartTime],[0.25,0.75,0.8-2/25]);
  const word={entryAnchorWordId:"s1:word-001",exitAnchorWordId:"s1:word-001",exitAnchorOffsetFrames:3};
  assert.equal(engine.resolveBeatRenderWindow({...beat,...word},map,anchors).exitStartTime,0.72);
  assert.throws(()=>engine.resolveBeatRenderWindow({...beat,...phrase,...word},map,anchors),/one timing source/);
  assert.throws(()=>engine.resolveBeatRenderWindow({...beat,...phrase,exitAnchorPhraseId:"missing"},map,anchors),/phrase anchor/);
});

test("caption installation preserves the exit tail and supports both the new and the old shadow", t => {
  const temp = rootTemp(t), transcript=sample("transcript");
  const outputs=[];
  const fixtures = [["new",root,bundle,path.join(bundle,"scripts")]];
  if (hasLegacy) fixtures.unshift(["old",legacy,path.join(legacy,"templates/hyperframes"),path.join(legacy,"scripts")]);
  for (const [id,skill,template,tools] of fixtures) {
    const map = sample("beat-map", skill);
    const job=path.join(temp,id), hf=path.join(job,"hyperframes");
    fs.cpSync(template,hf,{recursive:true});
    fs.mkdirSync(path.join(job,"state")); fs.mkdirSync(path.join(job,"captions"));
    write(path.join(job,"state/beat-map.json"),map);
    write(path.join(job,"state/transcript.json"),transcript);
    const design=path.join(job,"state/design-system.json");
    fs.copyFileSync(path.join(skill,"assets/design-system.default.json"),design);
    for (const {id} of map.beats) {
      const mod=path.join(hf,"mg",id); fs.mkdirSync(mod);
      fs.writeFileSync(path.join(mod,"fragment.html"),`<div data-beat-id="${id}"></div>`);
      fs.writeFileSync(path.join(mod,"style.css"),`[data-beat-id="${id}"] {visibility:hidden}`);
      fs.writeFileSync(path.join(mod,"timeline.mjs"),"timeline.set(root,{autoAlpha:1},beat.start);");
    }
    const captions=path.join(job,"captions/captions.json");
    write(captions,sample("captions.approved-semantic", skill));
    const pages=path.join(job,"captions/asr-pages.json");
    write(pages,sample("asr-pages"));
    write(path.join(job,"captions/caption-review-plan.json"),{...sample("caption-review-plan"),status:"approved"});
    script(tools,"check-captions",captions,pages,design);
    const index=path.join(hf,"index.html");
    script(tools,"install-captions",captions,index,design);
    script(tools,"check-captions",captions,pages,design,index);
    const full=readText(index);
    assert.ok(full.includes('data-caption-id="caption-0001"'));
    assert.ok(full.includes('exitStartTime: 1.5'));
    const window=path.join(hf,"chunks","tail","index.html");
    script(tools,"build-composition",hf,"--start-frame","45","--end-frame","65","--output",window);
    outputs.push([full,readText(window)]);
    if (id === "new") {
      assert.ok(full.includes(`--caption-shadow:${cssShadow}`));
      const D = json(design), C = json(captions);
      D.captions.shadow = C.style.shadow = {xPx:0,yPx:9,blurPx:21,color:"rgba(0, 0, 0, 0.76)"};
      write(design,D);write(captions,C);
      script(tools,"install-captions",captions,index,design);
      assert.equal(readText(index), full.replaceAll(cssShadow, legacyCssShadow));
    }
  }
  if (hasLegacy) {
    assert.deepEqual(outputs[1],outputs[0].map(s=>withDefaultFont(s).replaceAll(legacyCssShadow,cssShadow)));
  }
});
