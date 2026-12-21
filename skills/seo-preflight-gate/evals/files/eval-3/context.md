# 上下文：eval-3（unexpected-noindex）

**目标生产 URL：** https://example.com/pricing

这是一个单语言（英文）定价页，本应被索引。站点只有英文，因此 hreflang 不适用。

**HTTP 状态：** HTTP 200，无重定向。

**重要观察：** 在 staging 环境里，浏览器中的页面显示正常，但原始服务器 HTML（page.html）带有 `<meta name="robots" content="noindex, nofollow">`。对生产定价页来说这是无意的。sitemap 里没有 pricing URL，也没有任何站内页面链接到它。

**Sitemap：** 不包含 pricing URL（这是观察到的问题之一）。
