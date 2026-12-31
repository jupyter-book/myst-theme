---
'myst-to-react': patch
---

Fix accessible names of links that show text, such as footnote references ("[1]"), theorem and exercise labels ("Theorem 1"), and equation numbers ("(1)"). These links were given a generic `aria-label` such as "Link to Footnote", which replaced their visible text for screen reader and voice-control users and failed WCAG 2.5.3 (Label in Name). They are now named by their visible text, or by a label that includes it ("Footnote 1", "Equation 1"). Symbol-only links such as ¶ and ↩ are unchanged.
