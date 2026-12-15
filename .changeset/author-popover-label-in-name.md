---
'@myst-theme/frontmatter': patch
---

Fix the accessible name of the author button in the page byline. It had `aria-label="Author Details"`, which replaced the author's visible name for screen reader and voice-control users and failed WCAG 2.5.3 (Label in Name). The button is now named by the author's name, and still announces that it opens a pop-up with the author's details.
