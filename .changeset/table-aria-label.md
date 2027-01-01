---
'myst-to-react': patch
---

Only give the box around a table an `aria-label` when the table is wide enough to scroll. A table that is too wide for the page scrolls inside its box, and the box is then a "region" that keyboard users can reach and screen readers announce as "table content". When the table fits, the box is a plain `<div>`, and ARIA doesn't allow a name on an element without a role, so accessibility checkers such as axe-core flagged it. Tables look the same, and wide tables are still announced as before.
