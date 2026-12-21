# AGENTS.md

本仓库是 `skills` / `subagents` / `commands` / `plugins` / `hooks` / 全局级 `AGENTS.md` 的源头仓库（`plugins` / `hooks` 为预留目录）。内容全是 Markdown，没有构建、测试或 lint。安装与分发不在本仓库职责内——怎么装、怎么用，由使用者决定。

## 先读

新建或修改技能前，加载 `skill-creator` 技能；本仓库现有技能是风格范例。

## Skill 原则

- 先写清楚，再求简短：description 写做什么、什么时候用（500 字符内，触发词放前面），正文写怎么做（步骤、判断标准、坑），细节放 `references/`
- 不能为了简洁删掉硬规矩：不能碰付费 API、费用先问、在哪停这类底线必须写清楚
- 新技能统一用中文，description 和正文都是中文；技术术语保留英文原词
- 新建技能后，在 `agents/AGENTS.md` 的 `Skills` 里登记一行：什么时候用 → 先加载哪个 skill。这个文件每轮常驻、优先级高于技能，一个 skill 只出现一次，不复述 description

## 注意

- `agents/AGENTS.md` 是全局级 `AGENTS.md`，经 Magpie 的 Library 同步给各 agent，改动会影响所有项目里的 agent；保持通用，不要写仓库专属内容。
- 常驻提示词只留模型的非默认行为；`agents/AGENTS.md` 的「编码准则」节压缩自 Karpathy 原文，可以继续压。新增条款前先问一句「强模型是不是本来就这么做」。

## 改完

Markdown 与 YAML 能正常解析；结构有变化时顺手更新 `README.md`。
