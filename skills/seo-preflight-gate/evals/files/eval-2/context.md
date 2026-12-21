# 上下文：eval-2（missing-hreflang-pair）

**目标生产 URL：** https://example.com/blog/what-is-nofollow

这是双语站点。英文文章有一个中文兄弟页：
https://example.com/zh/blog/what-is-nofollow

**HTTP 状态：** HTTP 200，无重定向。没有 X-Robots-Tag 响应头。

**Sitemap：** 英文 URL 出现在 sitemap.xml 中。博客列表页用常规 `<a href>` 链接到英文文章。

**重要：** page.html 里的 `<head>` 缺少必需的 `x-default` hreflang，而且没有正确配对英文和中文版本。仔细检查原始服务器 HTML。
