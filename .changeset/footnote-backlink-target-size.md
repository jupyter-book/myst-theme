---
'@myst-theme/site': patch
---

Make the ↩ links in the Footnotes section at least 24 by 24 pixels, so they meet WCAG 2.5.8 (Target Size (Minimum)). Each ↩ link jumps back to one place the footnote is cited, and a footnote cited several times gets a column of them with no space in between. They were 23 pixels wide, so accessibility checkers such as Siteimprove flagged them. They now have a minimum size of 24 by 24 pixels, with the ↩ centered. The links look the same.
