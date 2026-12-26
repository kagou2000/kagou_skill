# 定剪动效工程

**已有工程不重新初始化。** 从已保存的 `state/`、`captions/`、`hyperframes/` 和 job 的定时、构建与渲染脚本继续。旧项目用自己的短句适配器或特定渲染入口时，保留这些文件；不要为了迁移目录重新分段或重选动画。

## 新建工程

在工作区的 `jobs/` 下用新目录；从技能目录运行以下 Git Bash 示例（Windows 的 Bash 是 `C:\Program Files\Git\bin\bash.exe`）。参数均可使用带引号的绝对路径：

```bash
bash scripts/new-job.sh "$JOB" "$LOCKED_VIDEO" review subtitles word
```

- 第三项 `review` / `auto` 是验收模式；第四项 `subtitles` / `motion-copy` 按[原版字幕模式](caption-modes.md)选。没有明确选字幕模式时，省略第四项（需要第五项时传 `""`），保留原版默认 `subtitles`，不把默认记录成用户已选择。
- 第五项默认 `word`，使用逐字节不变的原版引擎。只有匹配定剪的 SRT / 短句、指定时间码或画面帧时用 `interval`。它在 job 内安装区间适配器，同时保留原词级函数；同一工程里有真实词锚的节点仍走原词级计算。
- 脚手架只创建 `locked-roughcut`，保存源证据并将底片绑定到工程，不创建剪映草稿。原版媒体锁适用于有音画的定剪；纯无声特效项目在 job 内保留真实的无声媒体及其指纹，移除模板音频元素，对只接受音画双流的校验做对应适配，不添加假音轨。
- 原始模板以 1080×1920、30 fps 为示意值。用 FFprobe 的真实参数设置模板根尺寸、`data-width/height/fps`、设计系统画布、`meta.json` 和 beat map。核对显示旋转、实际帧率、有无原声；不添加裁切、调速或额外音轨。复现工程时复用其原始设置。
- 复用匹配版本的本地依赖；需要下载先确认。HyperFrames **0.7.60**、GSAP **3.13.0**。在 job 的 `hyperframes/` 运行 `npm run prepare:assets` 准备 GSAP。新工程自带 `assets/fonts/DouyinSansBold.ttf`，动效与字幕通过本地 `@font-face` 使用这份粗体字形，不再合成加粗。复现旧工程仍用其锁定字体，缺失时不静默替换。

## 定时与制作

`state/beat-map.json` 的 `fps` 和 `duration` 来自底片。按[完整制作规范](motion-contract.md)记录节点、台词映射、实际在画面的文案、主轴、拓扑、保护区和微事件。A 轴局部信息组替换，不累积；B 轴只在关系需要时展开，可保留有保护区的动态人物小窗。默认设计在 `state/design-system.json`，配方在技能的 `assets/recipes/`。

- 词级：`entryAnchorWordId`、`exitAnchorWordId`、`exitAnchorOffsetFrames`、`exitFrames` 使用原版语义和舍入，效果的可见尾巴可以跨过该句结束时间，最长到片尾。
- 短句：保留 `state/transcript.json` 中实际的 `segments[].id/start/end/text` 和 `entryAnchorPhraseId`、`exitAnchorPhraseId`。新 `interval` 工程沿用历史区间适配器的行为：句首/句尾可供动画取用，退场从 `beat.end - exitFrames / fps` 开始。指定时间码或观察到的画面用 `timingSource: "timecode"` / `"visual"` 以及实际 `start/end`；没有语音证据时不生成假台词。完全无台词时，渲染清单读取的 `state/transcript.json` 可以是 `{"segments":[]}`。
- 每个 `hyperframes/mg/<beat-id>/` 按模板 `mg/README.md` 写 `fragment.html`、`style.css`、`timeline.mjs`。一条可跳转的 GSAP 时间线；效果根节点初始隐藏，构建器生成最后的退场。字幕写入模板的字幕标记间，不手改生成的 `index.html`。

## 检查与交付

旧文档中的 `scripts/` 命令指 **job 的 `hyperframes/scripts/`**；`docs/*.md` 规范指**本技能的 `references/`**，`docs/motion-plan.md` 等制作产物则写入 job。使用绝对路径。`state/workflow.json` 是唯一进度记录；原始参考稿和 `【】` 备注用 `register-reference-script.mjs` 及原有核对流程。只对定剪走 `intake → transcription（导入现有时序）→ motion-plan → composition → render → complete`，不将缺少某类证据记录为已验证。

- 字幕：按 `check-caption-review-plan.mjs` → `promote-caption-review-plan.mjs` → `check-captions.mjs` → `install-captions.mjs` 安装确定的单行方案。纯字幕段不强加动效。视觉规划和创意确认分别用 `check-visual-plan.mjs`、`check-creative-confirmation.mjs`；`auto` 模式再跑[质量检查](quality-gates.md)中适用的布局、信息价值、字体和媒体验收。
- 只有短句或纯画面时，照[原版短句兼容规则](postproduction.md)对 job 内确实需要词时/桌面核验的规划器、字幕校验器或状态步骤做局部适配，并记录差异。渲染时间适配器不等于这些验证已通过；保留全文覆盖、真实时序、可读性和画面保护区检查。
- 在 job 的 `hyperframes/` 运行 `npm run build` 和 `npm run render`；底层均使用原版 job-local `build-composition.mjs` 和 `render-chunks.mjs`。渲染器检查锁定媒体指纹、分辨率、帧率、时长和原声。默认按原版阈值选择整片或分块；显式分块用 `npm run render:chunked`。返修用 `npm run render:revision` 生成 `output/final.candidate.mp4`，不覆盖已确认交付。不要用裸 CLI 替代运行清单、分块边界和校验流程。
