# myst-to-react

## 2.2.0

### Patch Changes

- 44cadfb: Fix accessible names of links that show text, such as footnote references ("[1]"), theorem and exercise labels ("Theorem 1"), and equation numbers ("(1)"). These links were given a generic `aria-label` such as "Link to Footnote", which replaced their visible text for screen reader and voice-control users and failed WCAG 2.5.3 (Label in Name). They are now named by their visible text, or by a label that includes it ("Footnote 1", "Equation 1"). Symbol-only links such as ¶ and ↩ are unchanged.
- 9837e5a: Update provider usages
- f8202cc: Use the `height` of an `iframe` node when it is set.
- Updated dependencies [f16be6b]
- Updated dependencies [1ed7a7d]
- Updated dependencies [9837e5a]
  - @myst-theme/common@2.2.0
  - @myst-theme/providers@2.2.0

## 2.1.1

### Patch Changes

- @myst-theme/providers@2.1.1
- @myst-theme/common@2.1.1

## 2.1.0

### Minor Changes

- c3e99b4: Bump minimim versions

### Patch Changes

- Updated dependencies [c3e99b4]
  - @myst-theme/providers@2.1.0
  - @myst-theme/common@2.1.0

## 2.0.0

### Minor Changes

- ced8bde: Drop support for React 16/17 & upgrade to React Router 8

### Patch Changes

- Updated dependencies [54f4d2c]
- Updated dependencies [ced8bde]
- Updated dependencies [80688e2]
  - @myst-theme/common@2.0.0
  - @myst-theme/providers@2.0.0

## 1.4.1

### Patch Changes

- @myst-theme/providers@1.4.1
- @myst-theme/common@1.4.1

## 1.4.0

### Patch Changes

- 87f3ee3: Expose accent, neutral, and semantic colors as CSS custom properties for theme customization
- 623f66d: 📦 Move to React 19 and update `peerDependencies`
- 6498c64: Use Jupyter-compatible cell IDs to support deep links
- babfb2f: Remove `orange`/`purple`/`gray` CSS color tokens.
  Use `theorem`/`example`/`proof` color schemes instead.
  Add a dedicated `--myst-color-error` group for UI error states (distinct from the content-level `danger` admonition).
  Fix some bugs and Tailwind color class usage remaining from the CSS custom properties refactor.
- Updated dependencies [168e19b]
- Updated dependencies [9c21b77]
- Updated dependencies [623f66d]
  - @myst-theme/providers@1.4.0
  - @myst-theme/common@1.4.0

## 1.3.1

### Patch Changes

- aac7f50: In highlighter, alias ts to typescript
- 4095409: Fix TOML highlighting
  - @myst-theme/providers@1.3.1

## 1.3.0

### Patch Changes

- b82356d: Add tabindex when equations overflow
- Updated dependencies [df76193]
  - @myst-theme/providers@1.3.0

## 1.2.2

### Patch Changes

- ad30791: Add aria tags to overflowing tables
  - @myst-theme/providers@1.2.2

## 1.2.1

### Patch Changes

- 0888410: Make overflowing content focusable
- Updated dependencies [0888410]
  - @myst-theme/providers@1.2.1

## 1.2.0

### Minor Changes

- 9ecc788: Add grid-item renderer

### Patch Changes

- f8ef1ef: Add both vert and horiz gap for badges
- Updated dependencies [f908854]
  - @myst-theme/providers@1.2.0

## 1.1.4

### Patch Changes

- @myst-theme/providers@1.1.4

## 1.1.3

### Patch Changes

- a8b0c87: Support a domain to treat as internal URLs
- a96413c: Fix ROR rendererwq
- Updated dependencies [a8b0c87]
  - @myst-theme/providers@1.1.3

## 1.1.2

### Patch Changes

- 7d92ceb: Make link icons stay on the same line as link
  - @myst-theme/providers@1.1.2

## 1.1.1

### Patch Changes

- ae018ba: Static links should not change the base URL
  - @myst-theme/providers@1.1.1

## 1.1.0

### Minor Changes

- 9bfb08e: Add more preview icons for github issues and PRs

### Patch Changes

- 75475f8: fix inline images that are linked as blocks
- c519f9b: Standardize link styles
- Updated dependencies [fd4708d]
  - @myst-theme/providers@1.1.0

## 1.0.1

### Patch Changes

- 92adc7d: Export `Callout` for direct reuse
- 796a556: Modify cross reference lookup for remote content (external references) to apply migration to the current AST version. Re-exporting the current AST version.
- 92adc7d: Aligned fallback component for `output` in `figure` `NodeRenderer` with how it is presented elsewhere
- c3c9e19: Use of `migrate()` updates to ensure full pass-through of the `PageLoader` data. At the moment `myst-migrate` only deals with `mdast` but in will likely deal with the entire page, this change enables that.
- Updated dependencies [c863568]
  - @myst-theme/providers@1.0.1

## 1.0.0

### Patch Changes

- bd19488: Fix inline images and centered figure captions
  - @myst-theme/providers@1.0.0

## 0.18.0

### Patch Changes

- 49fc460: Consume title in iframe renderer
- Updated dependencies [60cca10]
  - @myst-theme/providers@0.18.0

## 0.17.1

### Patch Changes

- @myst-theme/providers@0.17.1

## 0.17.0

### Patch Changes

- e345bfc: Fix code block cell background color stops for long lines and copy icon positioning
- 5310f76: Fix missing classname for image
- 2049d12: Upgrade to mystmd 1.5.1
- Updated dependencies [2049d12]
  - @myst-theme/providers@0.17.0

## 0.16.0

### Patch Changes

- 208c87e: Fix primary sidebar & header not showing navigation buttons correctly when ToC is hidden
- 05945ec: Fix jupyter cell buttons layout issues, myst-theme #593 and mystmd #2066, #2068
- e2fa549: Upgrade to scienceicons 0.0.13
- Updated dependencies [8fba231]
  - @myst-theme/providers@0.16.0

## 0.15.2

### Patch Changes

- @myst-theme/providers@0.15.2

## 0.15.1

### Patch Changes

- @myst-theme/providers@0.15.1

## 0.15.0

### Patch Changes

- @myst-theme/providers@0.15.0

## 0.14.3

### Patch Changes

- 2bd3881: Add `root` renderer
- 2bd3881: Ensure that a node with `{length: 0}` as a property can be rendered.
  - @myst-theme/providers@0.14.3

## 0.14.2

### Patch Changes

- a46ef25: Allow for no-width pilcrows on headings.
  - @myst-theme/providers@0.14.2

## 0.14.1

### Patch Changes

- 6cd2bbe: Simplify blocks
  - @myst-theme/providers@0.14.1

## 0.14.0

### Patch Changes

- 0c5f40a: Move ContentBlocks to MyST
- b0b67b6: Update to myst 1.3.24
- Updated dependencies [0c5f40a]
- Updated dependencies [b0b67b6]
- Updated dependencies [0c5f40a]
  - @myst-theme/providers@0.14.0

## 0.13.7

### Patch Changes

- 013cfeb: Add `class` to all myst-to-react components
- Updated dependencies [013cfeb]
  - @myst-theme/providers@0.13.7

## 0.13.6

### Patch Changes

- a4350b4: Always show hover HashLink on mobile
- c2db8fb: Render links with `button` class as buttons
- e65d974: Bump all myst and thebe package versions
- Updated dependencies [e65d974]
  - @myst-theme/providers@0.13.6

## 0.13.5

### Patch Changes

- fb1d1bd: Set min grid columns at main breakpoint
- 7dedad3: Hide content when tags are activated
- fdccb23: Add more support for class and identifier
  - @myst-theme/providers@0.13.5

## 0.13.4

### Patch Changes

- @myst-theme/providers@0.13.4

## 0.13.3

### Patch Changes

- @myst-theme/providers@0.13.3

## 0.13.2

### Patch Changes

- a2e58e5: Update to mystmd 1.3.13
- Updated dependencies [a2e58e5]
  - @myst-theme/providers@0.13.2

## 0.13.1

### Patch Changes

- 4d55ef2: Support parts mdast trees in page frontmatter
- 348bf3b: Fix themeing of code-blocks
- 50c6258: App failure when no footnote definition
- Updated dependencies [4d55ef2]
- Updated dependencies [23e9f9a]
  - @myst-theme/providers@0.13.1

## 0.13.0

### Patch Changes

- @myst-theme/providers@0.13.0

## 0.12.0

### Patch Changes

- 58d8756: Bumping `thebe-*` dependencies
- Updated dependencies [3ae88e1]
- Updated dependencies [a76b8f1]
  - @myst-theme/providers@0.12.0

## 0.11.0

### Patch Changes

- 844dbe3f: Updates to myst
- ed5a7f66: Allow for specific renderers
- Updated dependencies [844dbe3f]
- Updated dependencies [ed5a7f66]
  - @myst-theme/providers@0.11.0

## 0.10.0

### Patch Changes

- 7d8819d8: Add id to span/div nodes
- 8e5320bb: Admonitions can start open
  - @myst-theme/providers@0.10.0

## 0.9.10

### Patch Changes

- 54097c18: Upgrade to mystmd 1.3.0
- Updated dependencies [54097c18]
  - @myst-theme/providers@0.9.10

## 0.9.9

### Patch Changes

- @myst-theme/providers@0.9.9

## 0.9.8

### Patch Changes

- 37751810: Allow class option to flow through to containers for `aside`, `code`, `image`, `video`, `iframe`.
  - @myst-theme/providers@0.9.8

## 0.9.7

### Patch Changes

- @myst-theme/providers@0.9.7

## 0.9.6

### Patch Changes

- e96a3810: Can select inline text of footnotes
  - @myst-theme/providers@0.9.6

## 0.9.5

### Patch Changes

- 1169041e: Update `myst-*` and `thebe-*` deps
- e3ab7cd3: Add footnotes to bottom of page in addition to hover
- 0f053224: Use correct remoteBaseUrl on nested cross reference popups
- Updated dependencies [1169041e]
  - @myst-theme/providers@0.9.5

## 0.9.4

### Patch Changes

- c5b3ebec: Keep 3 node default for xref popup
  - @myst-theme/providers@0.9.4

## 0.9.3

### Patch Changes

- 2cae4c76: Allow for remote, recursive cross-references
- 2224feb9: Upgrade myst
- d1d2b7f1: Add ROR hover links
- 2cae4c76: Select the element that you scroll to programatically
- Updated dependencies [2cae4c76]
- Updated dependencies [2224feb9]
  - @myst-theme/providers@0.9.3

## 0.9.2

### Patch Changes

- @myst-theme/providers@0.9.2

## 0.9.1

### Patch Changes

- fbfb682b: Support numbered references
- 7eae252c: Stop using /lookup api for external sites
- 7eae252c: Upgrade MyST dependencies
- Updated dependencies [7eae252c]
  - @myst-theme/providers@0.9.1

## 0.9.0

### Patch Changes

- 34f2a76b: Update packages
- 9810bf7c: Support various types of margin content
- Updated dependencies [34f2a76b]
  - @myst-theme/providers@0.9.0

## 0.8.3

### Patch Changes

- 762fa839: Fix included content spacing
  - @myst-theme/providers@0.8.3

## 0.8.2

### Patch Changes

- d824eed8: Allow for id on an image/video
- 6f97346e: Update myst dependencies
- Updated dependencies [6f97346e]
  - @myst-theme/providers@0.8.2

## 0.8.1

### Patch Changes

- bb0f4b2b: Update myst versions
- Updated dependencies [bb0f4b2b]
  - @myst-theme/providers@0.8.1

## 0.8.0

### Minor Changes

- 6d116bda: Add support for margin directives

### Patch Changes

- @myst-theme/providers@0.8.0

## 0.7.0

### Minor Changes

- 5dea885b: Add support for pull-quotes, fix figure classes

### Patch Changes

- @myst-theme/providers@0.7.0

## 0.6.1

### Patch Changes

- @myst-theme/providers@0.6.1

## 0.6.0

### Minor Changes

- ffdae29e: Support align in table cells

### Patch Changes

- @myst-theme/providers@0.6.0

## 0.5.22

### Patch Changes

- 21d6dce0: Include user-specified classnames for admonitions
- 227326af: Allow inline code to have children.
- 993f4c3e: Look to original url to determine if a video
- b7cbb592: Prefix and suffix in citations
  - @myst-theme/providers@0.5.22

## 0.5.21

### Patch Changes

- @myst-theme/providers@0.5.21

## 0.5.20

### Patch Changes

- @myst-theme/providers@0.5.20

## 0.5.19

### Patch Changes

- @myst-theme/providers@0.5.19

## 0.5.18

### Patch Changes

- 8fa48f9: bump `myst-*`
- b6601f7: Add legend handler for containers
- b6601f7: Table styles and classes added
- Updated dependencies [8fa48f9]
  - @myst-theme/providers@0.5.18

## 0.5.17

### Patch Changes

- b4eadf0: Bumped `myst-*` dependencies
- Updated dependencies [b4eadf0]
- Updated dependencies [b4eadf0]
  - @myst-theme/providers@0.5.17

## 0.5.16

### Patch Changes

- d4631de: Update to remove myst-cli-utils
- Updated dependencies [d4631de]
  - @myst-theme/providers@0.5.16

## 0.5.15

### Patch Changes

- 9f44076: Update myst deps
- d21e6f2: Updates to myst and bug fix for myst-demo (clone for html output).
- acc8441: Improve handling for subfigures
- Updated dependencies [9f44076]
- Updated dependencies [d21e6f2]
  - @myst-theme/providers@0.5.15

## 0.5.14

### Patch Changes

- 4d0448b: Fix table overflow inside of a figure
- 92effe9: Remove code when visibility === hidden
  - @myst-theme/providers@0.5.14

## 0.5.13

### Patch Changes

- b7bcab9: Update myst deps
- Updated dependencies [b7bcab9]
  - @myst-theme/providers@0.5.13

## 0.5.12

### Patch Changes

- d997102: Update packages to latest myst versions
- Updated dependencies [d997102]
  - @myst-theme/providers@0.5.12

## 0.5.11

### Patch Changes

- bdfc143: Add div and span nodes
- 6db9952: Add span and fix citation link styles
- d812cf3: Improve link URL copying
- c4f154d: Ensure icon is correct size without styles
  - @myst-theme/providers@0.5.11

## 0.5.10

### Patch Changes

- @myst-theme/providers@0.5.10

## 0.5.9

### Patch Changes

- bc17e8f: Change the hover-document css to get around downstream error
- b86d16b: Update missing dependencies
- d31527b: Fix ESM import of code styles
- Updated dependencies [7520e66]
  - @myst-theme/providers@0.5.9

## 0.5.8

### Patch Changes

- 995ed63: Move teo ESM only
- Updated dependencies [995ed63]
  - @myst-theme/providers@0.5.8

## 0.5.7

### Patch Changes

- 1d29272: export HashLink
- 42314ec: Add filename to codeblock
- c3c8175: Update myst dependencies
- bf66da0: Allow citations to be elements other than `cite` (e.g. a Figure 1 reference is a span element.)
- Updated dependencies [c3c8175]
  - @myst-theme/providers@0.5.7

## 0.5.6

### Patch Changes

- e6c1ec89: Added ability to start thebe sessions for notebooks on the correct path such that relative importants and file loading will work. As a result base `myst` packages have also been upgraded, mainly for types so we can consume the new `location` field appropraitely, that holds the path information.
- Updated dependencies [e6c1ec89]
  - @myst-theme/providers@0.5.6

## 0.5.5

### Patch Changes

- @myst-theme/providers@0.5.5

## 0.5.4

### Patch Changes

- Updated dependencies [7a4d5a6]
  - @myst-theme/providers@0.5.4

## 0.5.3

### Patch Changes

- 88097cf: Update icon sizes to be explicit rather than class names
- Updated dependencies [1948a7a]
  - @myst-theme/providers@0.5.3

## 0.5.2

### Patch Changes

- @myst-theme/providers@0.5.2

## 0.5.1

### Patch Changes

- @myst-theme/providers@0.5.1

## 0.5.0

### Patch Changes

- Updated dependencies [0536fa7]
  - @myst-theme/providers@0.5.0

## 0.4.2

### Patch Changes

- 03538542: Upgrade myst packages to 1.1.8
- Updated dependencies [03538542]
  - @myst-theme/providers@0.4.2

## 0.4.1

### Patch Changes

- Updated dependencies [56523c92]
  - @myst-theme/providers@0.4.1

## 0.4.0

### Minor Changes

- 8a4106cd: Update to myst renderer as a react component

### Patch Changes

- b2010904: Add tooltips for inline interactive content
- 476a7153: Improvements to simplified code-copy button
- d714469a: Updates to myst-common dependencies
- Updated dependencies [8a4106cd]
- Updated dependencies [d714469a]
  - @myst-theme/providers@0.4.0

## 0.3.8

### Patch Changes

- @myst-theme/providers@0.3.8

## 0.3.7

### Patch Changes

- @myst-theme/providers@0.3.7

## 0.3.6

### Patch Changes

- @myst-theme/providers@0.3.6

## 0.3.5

### Patch Changes

- @myst-theme/providers@0.3.5

## 0.3.4

### Patch Changes

- b81068ec: Updates for Jupyter
  - @myst-theme/providers@0.3.4

## 0.3.3

### Patch Changes

- 162c9eff: Update chemical formula parsing and presentation
  - @myst-theme/providers@0.3.3

## 0.3.2

### Patch Changes

- @myst-theme/providers@0.3.2

## 0.3.1

### Patch Changes

- @myst-theme/providers@0.3.1

## 0.3.0

### Minor Changes

- 6404d386: Update to myst v1 release (ESM)

### Patch Changes

- 981c3f22: Incorrect `myst-common` dependency
- Updated dependencies [6404d386]
  - @myst-theme/providers@0.3.0

## 0.2.10

### Patch Changes

- 067280cb: Upgrades to myst parsers and frontmatter
- f3cdccd5: Improve cross references for remote references
- f3cdccd5: Select definition description as well as term in cross reference
- Updated dependencies [067280cb]
- Updated dependencies [f3cdccd5]
- Updated dependencies [f9729bd3]
- Updated dependencies [f397bb2d]
  - @myst-theme/providers@0.2.10

## 0.2.9

### Patch Changes

- @myst-theme/providers@0.2.9

## 0.2.8

### Patch Changes

- bab1c8ca: Unknown directives
- 194936be: Update citation to avoid bad hook pattern
  - @myst-theme/providers@0.2.8

## 0.2.7

### Patch Changes

- d759a2b1: Remove log message from github code
- 8003d1d1: Add sphinx exercise clone
- c5aeda42: Replace the url with the current hash for cross references and document outlines
- 3420bb75: Text color inherit for proof label
- 116cb0a0: Fix math scrollbars
- 415180df: Open details for local cross references
  - @myst-theme/providers@0.2.7

## 0.2.6

### Patch Changes

- 4c9b763a: Add github issue and pull request previews
- 4c9b763a: Updates to styles for hover documents
- ab65900d: Align the proof header in darkmode
- 7adbb049: Fix margins on admonitions and site footer
  - @myst-theme/providers@0.2.6

## 0.2.5

### Patch Changes

- 4232ab31: Move to hover links rather than click links
- f2a69cab: Add baseurl to link card
  - @myst-theme/providers@0.2.5

## 0.2.4

### Patch Changes

- 98b77049: Add support for proofs, theorems and examples
  - @myst-theme/providers@0.2.4

## 0.2.3

### Patch Changes

- aaa79100: Mute videos for autoplay
  - @myst-theme/providers@0.2.3

## 0.2.2

### Patch Changes

- @myst-theme/providers@0.2.2

## 0.2.1

### Patch Changes

- 4f90db5e: Handle an image being an mp4
- d3c1038b: Updates to margins for improved alignment of elements
  - @myst-theme/providers@0.2.1

## 0.2.0

### Minor Changes

- Deprecate urlbase and have flat sites

### Patch Changes

- f23d39ee: Fix cross references to code blocks
- dc9fd53a: Add html --> xml and md --> markdown conversion in lang syntax
- a61aa03a: Improve margins on children and balancing of callouts and equations.
- e8802ba1: Add new baseurl provider and remove previous one in article references provider
- e8802ba1: Add NavLink to the providers in Theme
- e8802ba1: Consume dataUrl directly rather than imlpicitly constructing with appened .json
- c0f13f88: Use renderers in footnote provider
- 957cb230: Show hashlinks for figures and equations in cross-references
- Updated dependencies [e8802ba1]
- Updated dependencies [e8802ba1]
- Updated dependencies [e8802ba1]
  - @myst-theme/providers@0.2.0

## 0.1.38

### Patch Changes

- Updated dependencies [8615bb06]
  - @myst-theme/providers@0.1.38

## 0.1.37

### Patch Changes

- 0858c076: Add inline expressions
- ae4848dd: Add Thebe to theme
- Updated dependencies [ae4848dd]
  - @myst-theme/providers@0.1.37

## 0.1.36

### Patch Changes

- 4ad8313a: Improve the rendering of code outputs in jupyter
- 5feddf51: Treeshake @heroicons
- 43e26206: Improve SIUnits
  - @myst-theme/providers@0.1.36

## 0.1.35

### Patch Changes

- @myst-theme/providers@0.1.35

## 0.1.34

### Patch Changes

- f125d15: Update packages to latest versions. Add JATS support.
- Updated dependencies [f125d15]
  - @myst-theme/providers@0.1.34

## 0.1.33

### Patch Changes

- @myst-theme/providers@0.1.33

## 0.1.32

### Patch Changes

- ae5b378: Fix shadow in callout in environments (jupyterlab) that have larger padding
- cc5a023: Add tasklists and update packages
  - @myst-theme/providers@0.1.32

## 0.1.31

### Patch Changes

- 1c05efd: Update links to be un-effected by downstream style changes in Jupyter
  - @myst-theme/providers@0.1.31

## 0.1.30

### Patch Changes

- e35e10e: Update packages (especially headlessui)
  - @myst-theme/providers@0.1.30

## 0.1.29

### Patch Changes

- @myst-theme/providers@0.1.29

## 0.1.28

### Patch Changes

- @myst-theme/providers@0.1.28

## 0.1.27

### Patch Changes

- 7eec01a: Fix iframe width
- e1ecd26: parse footnote references in tex export
- 6083890: Upgrade myst to v0.1.17
- 0faf722: Change to a pilcrow marker `¶` instead of a hash link `#` for headers
- Updated dependencies [6083890]
  - @myst-theme/providers@0.1.27

## 0.1.26

### Patch Changes

- @myst-theme/providers@0.1.26

## 0.1.25

### Patch Changes

- 4e20392: Fix bug in tab set when it doesn't have items
- d221bf9: Update baseurl on crossReference links
- 28fc827: Update components to new myst-parser
- a3399e5: Simple admonitions and hide the icons
- Updated dependencies [28fc827]
  - @myst-theme/providers@0.1.25

## 0.1.24

### Patch Changes

- f3479f7: Introduce a grid-system
- 2b4e2ab: Simplify the copy-button styles
- 1979ca2: HashLinks for equations, figures and headers are now inside margins.
  - @myst-theme/providers@0.1.24

## 0.1.23

### Patch Changes

- ce48dce: Improve admonitions spacing and semantics when in dropdown.
- fddad13: Change copy icon to render on server by default
  - @myst-theme/providers@0.1.23

## 0.1.22

### Patch Changes

- b314737: Remove redux
  - @myst-theme/providers@0.1.22

## 0.1.21

### Patch Changes

- 90ffec2: Updates to myst dependencies
- Updated dependencies [90ffec2]
  - @myst-theme/providers@0.1.21

## 0.1.20

### Patch Changes

- Updates for repackaging for jupyterlab-myst
- Updated dependencies
  - @myst-theme/providers@0.1.20

## 0.1.19

### Patch Changes

- Change components to use @myst-theme
- ba0424a: Upgrade heroicons to v2
  - @myst-theme/providers@0.1.19

## 0.1.18

### Patch Changes

- 59d1788: Fix ansi-to-react overrides with react 18
- 4a8a317: Improve imports and update CI to test typescript compiling
- a19e590: Move Bibliography to @curvenote/site
- Updated dependencies [a19e590]
- Updated dependencies [4a8a317]
  - @myst-theme/providers@0.0.16

## 0.1.17

### Patch Changes

- b31b74b: Cards handle internal links
- 991b2be: Improve the definition lists to be strong in only certain cases
- Updated dependencies [7808157]
  - myst-transforms@0.0.7

## 0.1.16

### Patch Changes

- c268ff6: Footnotes in docx
- b96c7a4: Create number references for footnotes that skip reserved numbers, still look up on identifier
- 438cb2d: Images and cards improved handling including height prop
- Updated dependencies [286e24d]
- Updated dependencies [a8e68ec]
- Updated dependencies [c268ff6]
- Updated dependencies [b96c7a4]
- Updated dependencies [6c0d639]
- Updated dependencies [7f11596]
  - myst-to-docx@0.0.2
  - myst-transforms@0.0.6
  - @curvenote/blocks@1.5.15
  - @myst-theme/providers@0.0.15

## 0.1.15

### Patch Changes

- The package myst-utils was renamed to myst-common, we missed registering this by 7 hours. Super annoying, but it needs a bump across all packages.
- Updated dependencies
  - @curvenote/blocks@1.5.15
  - myst-to-tex@0.0.4
  - myst-transforms@0.0.5
  - @myst-theme/providers@0.0.14

## 0.1.14

### Patch Changes

- 327c19c: Introduce new link transforms for internal and external protocols including dois, rrids, wiki, and myst.
- abe8ac0: suppressHydrationWarning for copybutton
- de062e5: Add mermaid diagrams
- edf10cd: Introduce delete role for strikeout text
- edf10cd: Add dropdown class to admonitions
- Updated dependencies [327c19c]
- Updated dependencies [6b4c188]
- Updated dependencies [f6ad6c9]
- Updated dependencies [2f6e43a]
- Updated dependencies [f6ad6c9]
- Updated dependencies [edf10cd]
- Updated dependencies [f6ad6c9]
- Updated dependencies [631ee7c]
- Updated dependencies [5460169]
  - myst-transforms@0.0.4
  - myst-to-tex@0.0.3
  - @myst-theme/providers@0.0.13

## 0.1.13

### Patch Changes

- b63638b: Hide hash IDs for headers and equations if you are in a cross-reference.
- b63638b: Load cross-link information from local config
- b63638b: Parse frontmatter in myst demo
- Updated dependencies [b63638b]
- Updated dependencies [b63638b]
- Updated dependencies [b63638b]
- Updated dependencies [b63638b]
- Updated dependencies [b63638b]
  - myst-transforms@0.0.3
  - myst-to-tex@0.0.2
  - @myst-theme/providers@0.0.12

## 0.1.12

### Patch Changes

- 619328f: Add internal hover links with tooltips and other information
- 619328f: Improve cross-referencing of content in a book
- 619328f: Add initial version of LaTeX export to the output
- 619328f: Bring transforms into the frontend to allow for improved demo component
- 619328f: Add wikipedia hover links
- Updated dependencies [619328f]
- Updated dependencies [619328f]
- Updated dependencies [619328f]
  - myst-transforms@0.0.2

## 0.1.11

### Patch Changes

- 58adf87: Added consistent-type-imports eslint rule
- Updated dependencies [58adf87]
- Updated dependencies [9ae455e]
  - @curvenote/blocks@1.5.14
  - @myst-theme/providers@0.0.10

## 0.1.10

### Patch Changes

- b1efcf6: Export MySTRenderer as React Component
- Updated dependencies [e29e889]
  - @curvenote/blocks@1.5.13
  - @myst-theme/providers@0.0.9

## 0.1.9

### Patch Changes

- 54f2c4d: SI Units and chemical formulas as basic extensions

## 0.1.8

### Patch Changes

- 3d68483: Update to mystjs 0.0.13
  - @myst-theme/providers@0.0.8

## 0.1.7

### Patch Changes

- 92ceb9b: Export CopyIcon

## 0.1.6

### Patch Changes

- 01f73de: - `include` added as a directive
  - `tab-set` and `tab-item` added as directives
- 3f8249c: Node `abbr` is actually `abbreviation`, this was updated
- bc337d0: Added a MyST Demo Component
- Updated dependencies [01f73de]
  - @myst-theme/providers@0.0.7

## 0.1.5

### Patch Changes

- 1b23694: Update typescript and @curvenote/blocks
- Updated dependencies [0a1509c]
- Updated dependencies [1b23694]
  - @curvenote/blocks@1.5.9
  - @myst-theme/providers@0.0.5

## 0.1.4

### Patch Changes

- 3fe3e21: 👓 Improve contrast on blue text
  - @myst-theme/providers@0.0.3

## 0.1.3

### Patch Changes

- d89a0d8: `sourceUrl` has been renamed to `urlSource` for consistency with `urlOptimized`, this is backwards compatible.

## 0.1.2

### Patch Changes

- 45e7cb6: Introduce `thumbnailOptimized` using webp and create images that have a srcset in the web output.
  - @myst-theme/providers@0.0.2
