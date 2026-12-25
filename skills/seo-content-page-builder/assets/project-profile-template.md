# 内容页档案：`<project>`

> 复制到目标站点（例如 `docs/CONTENT_PAGES.md`、`CONTENT.md` 或 `content-profile.md`）后填一次。`seo-content-page-builder` 在动手前会先读它，而且从不替你编这些答案。
> 站点已有工具页档案（如 `docs/TOOL_PAGES.md`）或其他内容档案时，把这里缺的字段补进原档案，不要维护两份冲突的档案。
> 写短一点：它是契约，不是文档。标“可选”的字段没有就写“无”，不要为填表造假。

## 1. 内容页在哪里定义

- 页面路由/模板：`<file / route pattern>`
- 内容源文件/目录：`<path>`
- 页面清单/注册：`<file>`（新增/改写页面要登记什么）
- 导航、分类/枢纽页：`<file / data source>`
- sitemap 生成位置：`<file>`（是否自动生成）
- 生成文件/不能改的目录：`<list>`
- 内容计划输出路径：`<e.g. docs/content-plan-YYYY-MM.md>`

## 2. 页面类型模板

站点实际使用的页面结构优先于技能默认值。没有特别约定时，写“按技能默认”。

| 页面类型 | 必需结构 | 备注 |
|---|---|---|
| 博客文章 / 指南 / 教程 | `<导语 + H2 结构 + FAQ/下一步 + 内链>` | `<长度、作者、更新日期等惯例>` |
| 落地页 | `<首屏承诺 + 证据/截图 + CTA + 功能/价格/限制 + FAQ>` | `<不含站内交互工具>` |
| 对比 / 替代页 | `<首屏 CTA + 对比表 + 适合谁 + FAQ 含不适合谁>` | `<一竞品一页；竞品名合规要求>` |
| 站点其他内容页类型 | `<...>` | `<...>` |

## 3. 内容资产与真实材料

- 写作规范：`<style-guide.md path or inline>`
- 产品知识：`<product-knowledge.md path or inline>`
- 已规划内容：`<content-map.csv path>`
- 已发布内容：`<published-content.csv path>`
- 素材位置：`<screenshots / tests / user feedback / examples>`
- 谁提供材料/确认产品事实：`<role or person>`
- 不能写的宣称：`<e.g. no ratings, user counts, competitor prices, "free" claims>`
- 素材使用限制：`<版权、隐私、客户名称、截图脱敏>`

站点没有这些文件也可以做单页；技能会按需问材料，不要求你为了填表造一套文件。

## 4. 标题、meta 和 H1

- H1：`<field/file>`
- Meta title：`<field/file；是否自动追加品牌后缀>`
- Meta description：`<field/file>`
- 长度惯例（从同类型现有页面量出来）：`<ranges>`
- H1 字段会被导航/卡片复用吗？`<是/否 — 如果是，就写短>`
- Canonical / hreflang：`<how generated>`
- JSON-LD / 结构化数据：`<used types / fields / not used>`

## 5. 语言与路由

- 语言区域：`<list>`
- 各语言的发布规则：`<how pages declare locales>`
- slug 政策：`<slug rules>`
- 链接里的 URL 如何本地化：`<helper or convention>`
- hreflang 政策：`<rules>`
- 哪些语言原生撰写、哪些翻译：`<policy — 本技能默认原生撰写>`

## 6. 站内结构与内链

- 首页、分类/枢纽、内容页的层级：`<sketch or paths>`
- 顶部导航和面包屑的实现位置：`<files>`
- 内链库路径：`<sitemap.csv / route index / sitemap.xml>`；不存在时：`<will create from routes or ask>`
- 内容地图/已发布清单（如果有）：`<file>`
- 新增/改写页面需要更新的站内入口：`<nav / category / sitemap / page registry>`
- 内链政策：`<same-language links; anchor style; 3–6 相关页面是否为硬性要求; external-link policy>`

## 7. 关键词与页面登记

- 关键词登记表路径和格式：`<file>`；示例：`keyword | page URL | locale | status | primary or secondary`
- 页面登记表路径/格式：`<file>`
- 更新责任和时机：`<who / when>`
- 现有页面的词由哪个页面负责：`<reference>`

## 8. 验收命令与禁区

```bash
# 安装 / 类型检查 / lint / 测试 / 构建 / 预览命令，按实际执行顺序填写
```

- 要在构建产物而不是源码里检查的东西：`<examples>`
- 生成文件、不能改的目录或特定约定：`<list>`
- 部署命令（只在 Gate 3 之后使用）：`<command>`
- 内容页验证的额外脚本/清单：`<command or path>`

## 9. 站点政策

- 业务/合规限制：`<e.g. 医疗、金融、广告法的说法边界>`
- 外链政策：`<nofollow / only when sentence needs it / etc.>`
- 隐私、版权和用户内容政策：`<notes>`
- 写作规范：`<拼写变体、日期格式、语体、第二人称>`
- 每种页面类型的结构化数据：`<which schema; fields to avoid>`
- 不能违反的其他规则：`<notes>`
