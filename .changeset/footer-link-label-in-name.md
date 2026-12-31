---
'@myst-theme/site': patch
---

Fix the previous/next links at the bottom of each page so they meet WCAG 2.5.3 (Label in Name). Each link shows a small section name above the page title, for example "Tutorials" above "Scientific Articles", but had `aria-label="Next: Scientific Articles"`. Because that label left out the visible section name, accessibility checkers such as Siteimprove and axe-core flagged every such link. The section name is now hidden from screen readers as repeated context, and the `aria-label` is replaced by "Next:" or "Previous:" text that only screen readers get. The links look the same, and screen readers still announce "Next: Scientific Articles".
