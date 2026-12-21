# 上下文：eval-4（wrong-canonical）

**目标生产 URL：** https://example.com/tools/keyword-extractor

这是一个单语言（英文）工具页。hreflang 不适用。

**HTTP 状态：** HTTP 200，无重定向。没有 X-Robots-Tag 响应头。

**重要：** page.html 里的 canonical `<link rel="canonical">` 指向的 URL 与目标不同——它指向 https://example.com/tools/keyword-analyzer（一个相似但不同的工具页）。这个 bug 会让 Google 把错误的 URL 当作 canonical。

**Sitemap：** 包含目标 URL。工具列表页用常规 `<a href>` 链接到它。
