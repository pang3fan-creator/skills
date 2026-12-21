# 上下文：eval-0（sr-fully-compliant）

**目标生产 URL：** https://example.com/blog/building-a-backlink-checker

这是一个英文文章页。站点是单语言（仅英文），因此 hreflang 不适用——没有兄弟翻译版本。

**HTTP 状态：** 生产 URL 单次请求返回 HTTP 200（无重定向）。未发送 X-Robots-Tag 响应头。

**Sitemap：** 站点只有一个 sitemap，即 `sitemap.xml`，其中包含这个精确 URL。站内博客列表页用常规 `<a href>` 链接到这篇文章。

页面完全服务端渲染。`<title>`、`<h1>` 和正文文本都在给定的原始服务器 HTML（page.html）里。
