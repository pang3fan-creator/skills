# Agent Skills

面向 AI 编程 Agent（Open Code、CodeX、Claude Code 及兼容工具）的技能与命令集合，不绑定特定 Agent。

## 技能

| 技能 | 说明 |
|------|------|
| **eli5** | 把话题讲给五岁小孩听 |
| **seo-content-page-builder** | 按关键词做内容页：批量选题规划、SERP 与意图、内容 Brief、写作与验证 |
| **seo-preflight-gate** | 发布前 SEO 门禁：检查 H1、canonical、noindex、hreflang、sitemap、内链 |
| **seo-tool-page-builder** | 按关键词新建工具页：SERP 立项、首屏工具、页面文案、内链与验证 |
| **seo-webcafe** | 通过浏览器从 seo.web.cafe 获取实时 SEO 数据（关键词难度 KD、拓词、SERP、DR、估值、页面体检等） |

## 命令

| 命令 | 说明 |
|------|------|
| **docs-audit** | 按「README 做索引 / `AGENTS.md` 放规则 / `docs/` 放事实」审查文档；找出重复、孤儿和错层内容 |

## 参考

| 文档 | 说明 |
|------|------|
| [local/analytics-kit.md](local/analytics-kit.md) | 面向 GSC、GA4、Clarity、Bing Webmaster、Ahrefs 和关键词难度的类型安全分析客户端 |

## 文档

| 文档 | 说明 |
|------|------|
| [docs/内容写作资料.md](docs/内容写作资料.md) | 内容页 skill 的资料底稿：seowiki 对照、增量资料、可复用素材与已定口径 |

## 目录结构

```
agents/       全局 AGENTS.md 规范
commands/     斜杠命令
docs/         项目文档
local/        放在 docs/ 之外的参考资料
skills/       技能包（SKILL.md + references/、assets/、scripts/、evals/）
hooks/        预留
mcps/         预留
plugins/      预留
```
