---
'@myst-theme/prerender': patch
---

Fix static HTML builds with a `BASE_URL` not hydrating when served at the bare base path (e.g. `/sdk` without a trailing slash).
