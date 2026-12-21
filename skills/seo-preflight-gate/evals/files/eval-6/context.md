# 上下文：eval-6（noindex-header）

**目标生产 URL：** https://example.com/backlink-tracker

这是一个单语言（英文）产品页，本应被索引。hreflang 不适用。

**重要：** 生产响应发送了 HTTP 响应头：

```
X-Robots-Tag: noindex
```

page.html 里的 `<meta name="robots">` 是 `index, follow`（干净），但 `X-Robots-Tag` HTTP 响应头带了 `noindex`。问题就出在这里——即使 meta 标签干净，HTTP 响应头也会阻止索引。

**Sitemap：** 包含目标 URL。首页用常规 `<a href>` 链接到它。
