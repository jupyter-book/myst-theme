---
'@myst-theme/site': patch
'@myst-theme/article': patch
'@myst-theme/book': patch
---

Call `plausible.init()` when `analytics_plausible` is a script URL. The modern Plausible script only starts tracking after this call, so pageviews were not being recorded.
