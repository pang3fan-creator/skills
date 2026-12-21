# 上下文：eval-1（client-only-heading）

**目标生产 URL：** https://example.com/tools/backlink-analyzer

这是一个单语言（英文）工具页。站点只有英文，因此 hreflang 不适用。站点用客户端渲染生成标题。

**HTTP 状态：** HTTP 200，无重定向。没有 X-Robots-Tag 响应头。

**Sitemap：** 该 URL 出现在 sitemap.xml 中。一个工具列表页用常规 `<a href>` 链接到它。

**重要：** 页面是客户端渲染的 SPA。原始服务器 HTML（page.html）的 `<head>` 里有 title，但 `<h1>` 和正文文本是在水合之后由客户端 JavaScript 渲染的——它们不在给定的服务器响应里。
