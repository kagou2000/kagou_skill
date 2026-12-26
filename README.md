# kagou_skill

一组用于视频文案创作、剪映专业版（Jianying Pro）和 CapCut 后期制作的本地 Agent 技能。

## 包含的技能

### [`kagou-writing`](.agents/skills/kagou-writing/SKILL.md)

为「Kagou的日常」选题、写口播、改旧稿。可以在本地 Youtuber 素材库中调用，也可以指定库路径。此技能不附带私人文稿。

> 用 $kagou-writing 找找选导师的旧稿，改成一段给准研究生的口播。

### `jianying-draft-project`

根据本地媒体、粗剪决定、EDL JSON 和 SRT 字幕生成剪映可识别的草稿项目。

主要能力：

- 从结构化 EDL 创建剪映时间线
- 引用原始视频并保留源素材时间范围
- 可选导入 SRT 字幕轨道
- 生成 `draft_content.json` 和 `draft_meta_info.json`
- 支持生成前的 EDL 校验

### `jianying-srt-export`

通过剪映自动字幕或备用语音识别流程，将视频、音频转换为剪映或 CapCut 可导入的 UTF-8 SRT 字幕。

### [`kagou-capcut-roughcut`](.agents/skills/kagou-capcut-roughcut/SKILL.md)

用本地 CapCut Mate 把口播或访谈素材剪成可回剪的剪映草稿，适合挑重录、删赘余和修气口。需要在剪辑工作区准备 CapCut Mate 及剪映。已有对应原片的 SRT 可直接复用。详见 [CapCut Mate 集成说明](.agents/skills/kagou-capcut-roughcut/references/capcut-mate.md)。

### [`kagou-motion`](.agents/skills/kagou-motion/SKILL.md)

用 HyperFrames 给定剪视频制作动态图解、文字动画和字幕样式。仓库包含动效模板和示例。初始化工程需要 Bash、Node.js、jq 和 FFmpeg，渲染依赖见[工程说明](.agents/skills/kagou-motion/references/composition.md)。

## Draft 功能的开源依赖

`jianying-draft-project` 的剪映草稿生成能力依赖开源项目
[GuanYixuan/pyJianYingDraft](https://github.com/GuanYixuan/pyJianYingDraft)。它提供了通过 Python 创建剪映草稿、轨道、素材片段和字幕等内容的基础能力。

本仓库当前固定使用 `pyjianyingdraft==0.2.6`，并在它的基础上提供：

- 面向 Agent 的 `SKILL.md` 工作流程和安全约束
- EDL JSON 的解析与生成前校验
- 视频片段、时间线和 SRT 字幕的统一构建入口
- 技能目录内独立运行环境的安装及检查脚本

`pyJianYingDraft` 的版权及许可证归其原作者和贡献者所有；使用或分发时请同时遵守该上游项目的许可证。

## 目录结构

```text
.agents/skills/
├── kagou-writing/
│   └── SKILL.md
├── jianying-draft-project/
│   ├── SKILL.md
│   ├── requirements.txt
│   ├── references/
│   └── scripts/
├── jianying-srt-export/
│   └── SKILL.md
├── kagou-capcut-roughcut/
│   └── SKILL.md
└── kagou-motion/
    └── SKILL.md
```

## 安装

克隆仓库：

```bash
git clone git@github.com:kagou2000/kagou_skill.git
cd kagou_skill
```

草稿生成技能使用独立的本地 Python 运行环境。首次使用时运行：

```powershell
python .agents/skills/jianying-draft-project/scripts/check_environment.py
python .agents/skills/jianying-draft-project/scripts/install_dependencies.py
```

依赖会安装到技能目录内的 `.runtime`，该目录不会提交到 Git。

## 草稿生成示例

仅校验 EDL：

```powershell
python .agents/skills/jianying-draft-project/scripts/build_draft.py `
  --edl D:\path\to\rough_cut_edl.json `
  --name demo-draft `
  --validate-only
```

生成带字幕的剪映草稿：

```powershell
python .agents/skills/jianying-draft-project/scripts/build_draft.py `
  --edl D:\path\to\rough_cut_edl.json `
  --srt D:\path\to\subtitles.srt `
  --name demo-draft
```

默认草稿输出目录为：

```text
D:\JianyingPro Drafts\<draft-name>
```

EDL 字段格式和完整工作流请参阅各技能目录中的 `SKILL.md`。

## 使用提醒

- 不要直接修改剪映生成的编码或二进制形式原生草稿。
- 建议始终生成新的草稿目录，并保留原始媒体文件不变。
- 草稿生成后应在剪映专业版中检查媒体链接、视频轨和字幕轨。
- `.runtime`、Python 缓存及本地环境文件已通过 `.gitignore` 排除。

## 已验证环境

- Windows
- Jianying Professional `10.6.0.14057`
- `pyjianyingdraft==0.2.6`

## License

仓库未指定统一许可证。`kagou-capcut-roughcut` 和 `kagou-motion` 各自附带 LICENSE 和 NOTICE，抖音美好体随附 [SIL Open Font License 1.1](.agents/skills/kagou-motion/assets/hyperframes/assets/fonts/OFL.txt)。
