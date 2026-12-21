# 上下文：eval-8（client-only-internal-link）

**目标生产 URL：** https://example.com/tools/outreach-helper

这是一个单语言（英文）工具页。hreflang 不适用。

**HTTP 状态：** HTTP 200，无重定向。没有 X-Robots-Tag 响应头。

**重要：** 站点是 SPA。站内列表页（index.html）的导航和工具链接完全由客户端 JavaScript 渲染——原始 HTML 里没有指向 `/tools/outreach-helper` 的服务器渲染 `<a href>`。唯一指向目标的链接在客户端水合后运行的 JS 字符串里。

**Sitemap：** 包含目标 URL。

按技能的第 7 项检查规则，只有客户端渲染入链的页面判 FAIL（weak），因为不执行 JavaScript 的爬虫可能看不到这条链接，不会把它当作抓取路径。
