# 工具站档案：`<project>`

> 复制到目标站点（例如 `docs/TOOL_PAGES.md`）后填一次。`seo-tool-page-builder` 在动手前会先读它，而且从不替你编这些答案。
> 站点如果已经有 `CONTENT.md` 或 `content-profile.md`，把缺少的工具页字段补进原档案，不要维护两份冲突的档案。
> 写短一点：它是契约，不是文档。

## 1. 新工具页在哪里定义

- 工具页路由/模板：`<file / route pattern>`
- 页面组件与共享布局：`<path>`
- 页面清单/工具清单：`<file>`（新增页面要在这里登记什么）
- 导航、分类、枢纽页：`<file / data source>`
- sitemap 生成位置：`<file>`（是否自动生成）
- 不能编辑的生成文件：`<files>`

## 2. 工具本体与结果

- 已有工具组件/入口表单模式：`<path / example>`
- 服务端函数/API 路由模式：`<path / example>`
- 模型/外部 API 及用途：`<provider / env var names>`
- 上传与存储：`<R2/S3/local/…; limits; cleanup>`
- 结果生成与结果展示：`<where stored; page or result component; examples>`
- 用户结果页的索引政策：`<noindex / noindex + robots / not applicable>`
- 登录、支付、积分/额度、免费限制：`<where implemented>`
- 工具通常要求的限制、错误处理和重试模式：`<notes>`

## 3. 标题、meta 和 H1

- H1：`<field/file>`
- Meta title：`<field/file；是否自动追加品牌后缀>`
- Meta description：`<field/file>`
- 长度惯例（从同类型现有页面量出来）：`<ranges>`
- Canonical / hreflang：`<how generated>`
- JSON-LD：`<used types / fields / not used>`

## 4. 语言与路由

- 语言区域：`<list>`
- 各语言的发布规则：`<how pages declare locales>`
- slug 政策：`<slug rules>`
- 链接里的 URL 如何本地化：`<helper or convention>`
- hreflang 政策：`<rules>`
- 哪些语言是原生撰写、哪些是翻译：`<policy — this skill writes natively by default>`

## 5. 站内结构与内链

- 首页、分类/枢纽、工具页的层级：`<sketch or paths>`
- 顶部导航和面包屑的实现位置：`<files>`
- 内链库路径：`<sitemap.csv / route index / sitemap.xml>`；不存在时：`<will create from routes or ask>`
- 现有内容地图/已发布清单（如果有）：`<file>`
- 新增页面需要更新的站内入口：`<nav / category / sitemap / page registry>`
- 内链政策：`<same-language links; anchor style; external-link policy>`

## 6. 关键词与页面登记

- 关键词登记表路径和格式：`<file>`；例如 `keyword | page URL | locale | status | primary or secondary`
- 页面登记表路径/格式：`<file>`
- 更新责任和时机：`<when / who>`
- 现有页面的词由哪个页面负责：`<reference>`

## 7. 验收命令与禁区

```bash
<安装 / 类型检查 / lint / 测试 / 构建 / E2E 命令，按实际执行顺序填写>
```

- 要在构建产物而不是源码里检查的东西：`<examples>`
- 生成文件、不能改的目录或特定约定：`<list>`
- 部署命令（只在 Gate 3 之后使用）：`<command>`

## 8. 外部服务与费用

- 付费 API/收费服务的审批规则：`<who approves, how to confirm>`
- 测试用额度/限制：`<free test quota, max calls, what counts as paid>`
- 密钥和环境变量约定：`<example>`
- 常见费用说明放在哪：`<docs path, if any>`

## 9. 站点政策

- 绝对不能做的宣称：`<examples: no ratings, user counts, competitor prices, “free” claims>`
- 外部链接政策：`<nofollow / only when sentence needs it / etc.>`
- 隐私、文件处理、用户内容政策：`<notes>`
- 写作规范：`<spelling variant, date format, tone, person>`
- 每种工具页的结构化数据：`<which schema; fields to avoid>`
- 其它不能违反的规则：`<notes>`
