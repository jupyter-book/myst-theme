# @myst-theme/site

## 2.2.0

### Patch Changes

- ee6252a: Fix the previous/next links at the bottom of each page so they meet WCAG 2.5.3 (Label in Name). Each link shows a small section name above the page title, for example "Tutorials" above "Scientific Articles", but had `aria-label="Next: Scientific Articles"`. Because that label left out the visible section name, accessibility checkers such as Siteimprove and axe-core flagged every such link. The section name is now hidden from screen readers as repeated context, and the `aria-label` is replaced by "Next:" or "Previous:" text that only screen readers get. The links look the same, and screen readers still announce "Next: Scientific Articles".
- 657480f: Make the ↩ links in the Footnotes section at least 24 by 24 pixels, so they meet WCAG 2.5.8 (Target Size (Minimum)). Each ↩ link jumps back to one place the footnote is cited, and a footnote cited several times gets a column of them with no space in between. They were 23 pixels wide, so accessibility checkers such as Siteimprove flagged them. They now have a minimum size of 24 by 24 pixels, with the ↩ centered. The links look the same.
- 7c96b97: Accept a Plausible script URL in `analytics_plausible`
- 9837e5a: Update provider usages
- Updated dependencies [649f75d]
- Updated dependencies [f16be6b]
- Updated dependencies [44cadfb]
- Updated dependencies [1ed7a7d]
- Updated dependencies [833f729]
- Updated dependencies [9837e5a]
- Updated dependencies [f8202cc]
  - @myst-theme/frontmatter@2.2.0
  - @myst-theme/common@2.2.0
  - myst-to-react@2.2.0
  - @myst-theme/providers@2.2.0
  - @myst-theme/diagrams@2.2.0
  - myst-demo@2.2.0
  - @myst-theme/search@2.2.0

## 2.1.1

### Patch Changes

- @myst-theme/providers@2.1.1
- @myst-theme/frontmatter@2.1.1
- @myst-theme/diagrams@2.1.1
- @myst-theme/common@2.1.1
- @myst-theme/search@2.1.1
- myst-to-react@2.1.1
- myst-demo@2.1.1

## 2.1.0

### Minor Changes

- c3e99b4: Bump minimim versions

### Patch Changes

- f3f6317: Fix link logic that added the site's base URL twice (e.g., `/blog/blog/`).
- Updated dependencies [c3e99b4]
  - myst-to-react@2.1.0
  - @myst-theme/frontmatter@2.1.0
  - myst-demo@2.1.0
  - @myst-theme/providers@2.1.0
  - @myst-theme/common@2.1.0
  - @myst-theme/search@2.1.0
  - @myst-theme/diagrams@2.1.0

## 2.0.0

### Major Changes

- ced8bde: Drop support for React 16/17 & upgrade to React Router 8

### Minor Changes

- 54f4d2c: Add a breadcrumb trail above the page title in the book theme.
  It lists the page's ancestors from the table of contents.
  Fix a small vertical misalignment between the left sidebar, page content, and right outline.

### Patch Changes

- 93f6065: Make links in the navbar look like UI not text links
- 1c50887: Make sidebar overlay show even without toc
- Updated dependencies [54f4d2c]
- Updated dependencies [ced8bde]
- Updated dependencies [80688e2]
  - @myst-theme/common@2.0.0
  - @myst-theme/frontmatter@2.0.0
  - myst-to-react@2.0.0
  - myst-demo@2.0.0
  - @myst-theme/providers@2.0.0
  - @myst-theme/diagrams@2.0.0
  - @myst-theme/search@2.0.0

## 1.4.1

### Patch Changes

- Updated dependencies [5243a23]
  - myst-demo@1.4.1
  - @myst-theme/providers@1.4.1
  - @myst-theme/frontmatter@1.4.1
  - @myst-theme/diagrams@1.4.1
  - @myst-theme/common@1.4.1
  - @myst-theme/search@1.4.1
  - myst-to-react@1.4.1

## 1.4.0

### Patch Changes

- 168e19b: Strip trailing slash from `BASE_URL` before use to avoid double slashes in hrefs.
  This affected the React state of TOC and its expansion.
  With no trailing slash in `BASE_URL`, have `withBaseurl` always re-insert one separating slash between `baseurl` and `url`.

  For static `myst build --html` exports, clicking a TOC header with a page associated does a reload.
  Avoid doing a setOpen before (since animation will play once page reload finishes).

  As an additional optimization, for now disable the TOC's open/close CSS animation entirely for static builds—we already have one flash due to the reload, so the animation feels egregious.

  Fix another source of flashing: the dismissible top banner determined its visible/height state (and dependents like the sidebar's position) in a `useEffect`, which runs after the browser paints. Switched to `useLayoutEffect` so that state is settled before the first paint instead of snapping into place a frame later.

- 87f3ee3: Expose accent, neutral, and semantic colors as CSS custom properties for theme customization
- e923170: Fix top-nav dropdown children ignoring `internal_domains`, so fully-qualified internal URLs open in the same tab instead of always opening in a new tab
- 623f66d: 📦 Move to React 19 and update `peerDependencies`
- 6498c64: Use Jupyter-compatible cell IDs to support deep links
- babfb2f: Remove `orange`/`purple`/`gray` CSS color tokens.
  Use `theorem`/`example`/`proof` color schemes instead.
  Add a dedicated `--myst-color-error` group for UI error states (distinct from the content-level `danger` admonition).
  Fix some bugs and Tailwind color class usage remaining from the CSS custom properties refactor.
- Updated dependencies [168e19b]
- Updated dependencies [87f3ee3]
- Updated dependencies [9c21b77]
- Updated dependencies [623f66d]
- Updated dependencies [6498c64]
- Updated dependencies [babfb2f]
  - @myst-theme/providers@1.4.0
  - myst-to-react@1.4.0
  - @myst-theme/frontmatter@1.4.0
  - myst-demo@1.4.0
  - @myst-theme/diagrams@1.4.0
  - @myst-theme/common@1.4.0
  - @myst-theme/search@1.4.0

## 1.3.1

### Patch Changes

- 007795e: Handle baseURL problems with static sites
- 4095409: Fix TOML highlighting
- 02c8537: Avoid flashing on initial page load
- Updated dependencies [a406632]
- Updated dependencies [aac7f50]
- Updated dependencies [4095409]
  - @myst-theme/diagrams@1.3.1
  - myst-to-react@1.3.1
  - @myst-theme/providers@1.3.1
  - @myst-theme/frontmatter@1.3.1
  - @myst-theme/common@1.3.1
  - @myst-theme/search@1.3.1
  - myst-demo@1.3.1

## 1.3.0

### Minor Changes

- b1f5ae4: Remove broken 'Link to Keywords' `HashLink`

### Patch Changes

- 9e431a9: Allow navbar to grow in height
- Updated dependencies [df76193]
- Updated dependencies [b82356d]
  - @myst-theme/providers@1.3.0
  - myst-to-react@1.3.0
  - @myst-theme/frontmatter@1.3.0
  - @myst-theme/diagrams@1.3.0
  - @myst-theme/common@1.3.0
  - @myst-theme/search@1.3.0
  - myst-demo@1.3.0

## 1.2.2

### Patch Changes

- Updated dependencies [ad30791]
  - myst-to-react@1.2.2
  - @myst-theme/providers@1.2.2
  - @myst-theme/frontmatter@1.2.2
  - @myst-theme/diagrams@1.2.2
  - @myst-theme/common@1.2.2
  - @myst-theme/search@1.2.2
  - myst-demo@1.2.2

## 1.2.1

### Patch Changes

- eed55ed: Re-order search entries to better behave under screen-readers.
  Add missing aria-expanded attribute.
- 472220e: Fix aria-controls in search popup
- Updated dependencies [0888410]
  - myst-to-react@1.2.1
  - @myst-theme/providers@1.2.1
  - @myst-theme/frontmatter@1.2.1
  - @myst-theme/diagrams@1.2.1
  - @myst-theme/common@1.2.1
  - @myst-theme/search@1.2.1
  - myst-demo@1.2.1

## 1.2.0

### Patch Changes

- f5e7528: Add accessible labels to footer links
- ee2d127: ✨ Add navbar_end part in navbar UI
- Updated dependencies [9ecc788]
- Updated dependencies [f908854]
- Updated dependencies [f8ef1ef]
  - myst-to-react@1.2.0
  - myst-demo@1.2.0
  - @myst-theme/providers@1.2.0
  - @myst-theme/frontmatter@1.2.0
  - @myst-theme/diagrams@1.2.0
  - @myst-theme/common@1.2.0
  - @myst-theme/search@1.2.0

## 1.1.4

### Patch Changes

- @myst-theme/providers@1.1.4
- @myst-theme/frontmatter@1.1.4
- @myst-theme/diagrams@1.1.4
- @myst-theme/common@1.1.4
- @myst-theme/search@1.1.4
- myst-to-react@1.1.4
- myst-demo@1.1.4

## 1.1.3

### Patch Changes

- a8b0c87: Support a domain to treat as internal URLs
- Updated dependencies [be43281]
- Updated dependencies [a8b0c87]
- Updated dependencies [a96413c]
  - @myst-theme/common@1.1.3
  - myst-to-react@1.1.3
  - @myst-theme/providers@1.1.3
  - @myst-theme/frontmatter@1.1.3
  - @myst-theme/diagrams@1.1.3
  - @myst-theme/search@1.1.3
  - myst-demo@1.1.3

## 1.1.2

### Patch Changes

- a569399: Make sidebar modal take up full height
- 2208b1e: Re-use classes for sidebar whitespace
- 192a1b0: Use parent width instead of screen size for page components to fix overflow
- c3c427d: Add alt text for logo
- Updated dependencies [7d92ceb]
- Updated dependencies [c3c427d]
  - myst-to-react@1.1.2
  - @myst-theme/common@1.1.2
  - @myst-theme/providers@1.1.2
  - @myst-theme/frontmatter@1.1.2
  - @myst-theme/diagrams@1.1.2
  - @myst-theme/search@1.1.2
  - myst-demo@1.1.2

## 1.1.1

### Patch Changes

- f722531: Increase contrast of search bar on dark mode
- Updated dependencies [ae018ba]
  - myst-to-react@1.1.1
  - @myst-theme/providers@1.1.1
  - @myst-theme/frontmatter@1.1.1
  - @myst-theme/diagrams@1.1.1
  - @myst-theme/common@1.1.1
  - @myst-theme/search@1.1.1
  - myst-demo@1.1.1

## 1.1.0

### Patch Changes

- e213587: On static builds, fix sidebar menu not expanding for current page (closes [#635](https://github.com/jupyter-book/mystmd/issues/2288)).
- 37fa906: Improve UX of ToC expand widget
- Updated dependencies [fd4708d]
- Updated dependencies [75475f8]
- Updated dependencies [c519f9b]
- Updated dependencies [9bfb08e]
  - @myst-theme/providers@1.1.0
  - myst-to-react@1.1.0
  - @myst-theme/frontmatter@1.1.0
  - @myst-theme/diagrams@1.1.0
  - @myst-theme/common@1.1.0
  - @myst-theme/search@1.1.0
  - myst-demo@1.1.0

## 1.0.1

### Patch Changes

- c863568: Fix base URL behavior in top nav
- Updated dependencies [eabac28]
- Updated dependencies [c863568]
- Updated dependencies [92adc7d]
- Updated dependencies [796a556]
- Updated dependencies [92adc7d]
- Updated dependencies [796a556]
- Updated dependencies [c3c9e19]
  - @myst-theme/frontmatter@1.0.1
  - @myst-theme/providers@1.0.1
  - myst-to-react@1.0.1
  - @myst-theme/common@1.0.1
  - @myst-theme/diagrams@1.0.1
  - @myst-theme/search@1.0.1
  - myst-demo@1.0.1

## 1.0.0

### Patch Changes

- Updated dependencies [16a3bc8]
- Updated dependencies [bd19488]
  - @myst-theme/common@1.0.0
  - myst-to-react@1.0.0
  - @myst-theme/providers@1.0.0
  - @myst-theme/frontmatter@1.0.0
  - @myst-theme/diagrams@1.0.0
  - @myst-theme/search@1.0.0
  - myst-demo@1.0.0

## 0.18.0

### Minor Changes

- dee582b: Add human-readable CSS classes to myst components

### Patch Changes

- 3a334e5: Reduce height of document outline in right panel to avoid overflowing the screen height
- c6699ff: Add hide_authors handling
- b5a3495: Add project.parts.primary_sidebar_footer option
- 60cca10: Adjust the primary sidebar height and positioning when banner is displayed.

  Also expose the banner state for other components to use.

- 7190e6c: Add baseurl to the sidebar links
- Updated dependencies [10a7355]
- Updated dependencies [dee582b]
- Updated dependencies [ba1e034]
- Updated dependencies [c6699ff]
- Updated dependencies [9f20d99]
- Updated dependencies [17b3b1b]
- Updated dependencies [60cca10]
- Updated dependencies [49fc460]
  - @myst-theme/frontmatter@0.18.0
  - @myst-theme/common@0.18.0
  - @myst-theme/search@0.18.0
  - @myst-theme/diagrams@0.18.0
  - @myst-theme/providers@0.18.0
  - myst-to-react@0.18.0
  - myst-demo@0.18.0

## 0.17.1

### Patch Changes

- b61c5ec: On static builds, fix sidebar menu not expanding for current page (closes [#635](https://github.com/jupyter-book/mystmd/issues/2288)).
- 630812f: Add `aria-label` for `DocumentOutline.tsx` dropdown button
- 4ee2d3f: Changes to DOM ordering to ensure that `main` encloses `article` and that there is only one `main` on a page in both themes.
- 8981edd: Fix top navigation links not following the BASE_URL environment variable
  - @myst-theme/providers@0.17.1
  - @myst-theme/frontmatter@0.17.1
  - @myst-theme/diagrams@0.17.1
  - @myst-theme/common@0.17.1
  - @myst-theme/search@0.17.1
  - myst-to-react@0.17.1
  - myst-demo@0.17.1

## 0.17.0

### Minor Changes

- e6921c2: Allow overriding URL that navigation bar logo links to.

### Patch Changes

- 2049d12: Upgrade to mystmd 1.5.1
- Updated dependencies [e345bfc]
- Updated dependencies [5310f76]
- Updated dependencies [2049d12]
  - myst-to-react@0.17.0
  - myst-demo@0.17.0
  - @myst-theme/providers@0.17.0
  - @myst-theme/common@0.17.0
  - @myst-theme/frontmatter@0.17.0
  - @myst-theme/diagrams@0.17.0
  - @myst-theme/search@0.17.0

## 0.16.0

### Minor Changes

- 8fba231: Render external URLs in table of contents

### Patch Changes

- 208c87e: Fix primary sidebar & header not showing navigation buttons correctly when ToC is hidden
- d2415a1: Make Jupyter tables readable in dark theme
- Updated dependencies [8fba231]
- Updated dependencies [e2fa549]
- Updated dependencies [968ad68]
- Updated dependencies [208c87e]
- Updated dependencies [05945ec]
- Updated dependencies [e2fa549]
  - @myst-theme/providers@0.16.0
  - @myst-theme/common@0.16.0
  - @myst-theme/frontmatter@0.16.0
  - myst-to-react@0.16.0
  - @myst-theme/diagrams@0.16.0
  - @myst-theme/search@0.16.0
  - myst-demo@0.16.0

## 0.15.2

### Patch Changes

- @myst-theme/providers@0.15.2
- @myst-theme/frontmatter@0.15.2
- @myst-theme/diagrams@0.15.2
- @myst-theme/common@0.15.2
- @myst-theme/search@0.15.2
- myst-to-react@0.15.2
- myst-demo@0.15.2

## 0.15.1

### Patch Changes

- @myst-theme/providers@0.15.1
- @myst-theme/frontmatter@0.15.1
- @myst-theme/diagrams@0.15.1
- @myst-theme/common@0.15.1
- @myst-theme/search@0.15.1
- myst-to-react@0.15.1
- myst-demo@0.15.1

## 0.15.0

### Patch Changes

- Updated dependencies [22a6321]
  - @myst-theme/frontmatter@0.15.0
  - @myst-theme/providers@0.15.0
  - @myst-theme/diagrams@0.15.0
  - @myst-theme/common@0.15.0
  - @myst-theme/search@0.15.0
  - myst-to-react@0.15.0
  - myst-demo@0.15.0

## 0.14.3

### Patch Changes

- b84cf8f: Enable a head react component for the Document to be passed in.
- b84cf8f: Move favicon/styles from LinkFunciton to React.
- Updated dependencies [2bd3881]
- Updated dependencies [2bd3881]
  - myst-to-react@0.14.3
  - @myst-theme/providers@0.14.3
  - @myst-theme/frontmatter@0.14.3
  - @myst-theme/diagrams@0.14.3
  - @myst-theme/common@0.14.3
  - @myst-theme/search@0.14.3
  - myst-demo@0.14.3

## 0.14.2

### Patch Changes

- Updated dependencies [a46ef25]
- Updated dependencies [55e0435]
- Updated dependencies [55e0435]
  - myst-to-react@0.14.2
  - @myst-theme/frontmatter@0.14.2
  - @myst-theme/providers@0.14.2
  - @myst-theme/diagrams@0.14.2
  - @myst-theme/common@0.14.2
  - @myst-theme/search@0.14.2
  - myst-demo@0.14.2

## 0.14.1

### Patch Changes

- Updated dependencies [6cd2bbe]
  - myst-to-react@0.14.1
  - @myst-theme/providers@0.14.1
  - @myst-theme/frontmatter@0.14.1
  - @myst-theme/diagrams@0.14.1
  - @myst-theme/common@0.14.1
  - @myst-theme/search@0.14.1
  - myst-demo@0.14.1

## 0.14.0

### Minor Changes

- 0c5f40a: Move ContentBlocks to MyST

### Patch Changes

- 0c5f40a: Remove unused function `isACodeCell`
- 0c5f40a: Remove deprecated `ArticlePage`
- 0c5f40a: Remove dependence on `@myst-theme/jupyter`
- b0b67b6: Update to myst 1.3.24
- Updated dependencies [0c5f40a]
- Updated dependencies [b0b67b6]
- Updated dependencies [0c5f40a]
- Updated dependencies [0ae2575]
  - myst-to-react@0.14.0
  - myst-demo@0.14.0
  - @myst-theme/providers@0.14.0
  - @myst-theme/diagrams@0.14.0
  - @myst-theme/common@0.14.0
  - @myst-theme/frontmatter@0.14.0
  - @myst-theme/search@0.14.0

## 0.13.7

### Patch Changes

- Updated dependencies [098de07]
- Updated dependencies [013cfeb]
  - @myst-theme/common@0.13.7
  - myst-to-react@0.13.7
  - @myst-theme/providers@0.13.7
  - @myst-theme/frontmatter@0.13.7
  - @myst-theme/diagrams@0.13.7
  - @myst-theme/jupyter@0.13.7
  - @myst-theme/search@0.13.7
  - myst-demo@0.13.7

## 0.13.6

### Patch Changes

- e65d974: Add enumerators to page titles and toc
- e65d974: Bump all myst and thebe package versions
- Updated dependencies [a4350b4]
- Updated dependencies [e65d974]
- Updated dependencies [c2db8fb]
- Updated dependencies [e65d974]
  - myst-to-react@0.13.6
  - @myst-theme/frontmatter@0.13.6
  - @myst-theme/common@0.13.6
  - myst-demo@0.13.6
  - @myst-theme/providers@0.13.6
  - @myst-theme/jupyter@0.13.6
  - @myst-theme/diagrams@0.13.6
  - @myst-theme/search@0.13.6

## 0.13.5

### Patch Changes

- 815265f: Update search to truncate long results
- 5311b9d: In this article --> Contents
- 40572ab: Hide long bibliography changed to 15
- a88fac6: Replace token-length limit with character-length limit, hide ellipsis from markup
- 7dedad3: Hide content when tags are activated
- Updated dependencies [ceb8196]
- Updated dependencies [fb1d1bd]
- Updated dependencies [7dedad3]
- Updated dependencies [fdccb23]
  - @myst-theme/jupyter@0.13.5
  - myst-to-react@0.13.5
  - @myst-theme/diagrams@0.13.5
  - myst-demo@0.13.5
  - @myst-theme/providers@0.13.5
  - @myst-theme/frontmatter@0.13.5
  - @myst-theme/common@0.13.5
  - @myst-theme/search@0.13.5

## 0.13.4

### Patch Changes

- cc7e94b: Update slugToUrl in article theme
  - @myst-theme/providers@0.13.4
  - @myst-theme/frontmatter@0.13.4
  - @myst-theme/diagrams@0.13.4
  - @myst-theme/jupyter@0.13.4
  - @myst-theme/common@0.13.4
  - @myst-theme/search@0.13.4
  - myst-to-react@0.13.4
  - myst-demo@0.13.4

## 0.13.3

### Patch Changes

- 8971790: Make margin for outline optional
- 653bd6c: Support url slugs with multiple path segments
- Updated dependencies [653bd6c]
  - @myst-theme/common@0.13.3
  - @myst-theme/providers@0.13.3
  - @myst-theme/frontmatter@0.13.3
  - @myst-theme/diagrams@0.13.3
  - @myst-theme/jupyter@0.13.3
  - @myst-theme/search@0.13.3
  - myst-to-react@0.13.3
  - myst-demo@0.13.3

## 0.13.2

### Patch Changes

- a2e58e5: Update to mystmd 1.3.13
- Updated dependencies [a2e58e5]
- Updated dependencies [a2e58e5]
  - @myst-theme/common@0.13.2
  - myst-to-react@0.13.2
  - @myst-theme/frontmatter@0.13.2
  - myst-demo@0.13.2
  - @myst-theme/providers@0.13.2
  - @myst-theme/jupyter@0.13.2
  - @myst-theme/diagrams@0.13.2
  - @myst-theme/search@0.13.2

## 0.13.1

### Patch Changes

- 4d55ef2: Support parts mdast trees in page frontmatter
- d175a30: Change focus when selecting titles or skip-to-article
- 23e9f9a: add useNavigateProvider
- Updated dependencies [4d55ef2]
- Updated dependencies [23e9f9a]
- Updated dependencies [348bf3b]
- Updated dependencies [50c6258]
  - myst-to-react@0.13.1
  - @myst-theme/frontmatter@0.13.1
  - myst-demo@0.13.1
  - @myst-theme/providers@0.13.1
  - @myst-theme/common@0.13.1
  - @myst-theme/diagrams@0.13.1
  - @myst-theme/jupyter@0.13.1
  - @myst-theme/search@0.13.1

## 0.13.0

### Patch Changes

- 336e47b: Update the search template options
- ab19540: 🔍 Make document outline collapsible
- Updated dependencies [d8b5e0b]
  - @myst-theme/search@0.13.0
  - @myst-theme/providers@0.13.0
  - @myst-theme/frontmatter@0.13.0
  - @myst-theme/diagrams@0.13.0
  - @myst-theme/jupyter@0.13.0
  - @myst-theme/common@0.13.0
  - myst-to-react@0.13.0
  - myst-demo@0.13.0

## 0.12.0

### Patch Changes

- 3ae88e1: Grow TOC on narrow screens
- a76b8f1: Support localStorage for theme persistence
- 58d8756: Bumping `thebe-*` dependencies
- Updated dependencies [3ae88e1]
- Updated dependencies [a76b8f1]
- Updated dependencies [58d8756]
  - @myst-theme/providers@0.12.0
  - myst-to-react@0.12.0
  - @myst-theme/jupyter@0.12.0
  - @myst-theme/diagrams@0.12.0
  - @myst-theme/frontmatter@0.12.0
  - @myst-theme/common@0.12.0
  - myst-demo@0.12.0

## 0.11.0

### Minor Changes

- 6ca6dbbb: Prepare for Remix v2

### Patch Changes

- 844dbe3f: Updates to myst
- ed5a7f66: Allow for specific renderers
- Updated dependencies [844dbe3f]
- Updated dependencies [ed5a7f66]
  - myst-to-react@0.11.0
  - myst-demo@0.11.0
  - @myst-theme/providers@0.11.0
  - @myst-theme/jupyter@0.11.0
  - @myst-theme/common@0.11.0
  - @myst-theme/frontmatter@0.11.0
  - @myst-theme/diagrams@0.11.0

## 0.10.0

### Minor Changes

- f0b52512: Rework TOC to PrimarySidebar

### Patch Changes

- a438bba1: Removing remix 2.0 peer dep
- f0b52512: Some alignment fixes, leaving more control over content top alignment to the theme
- 61e24ace: Hide TOC hamburger when TOC is hidden, remove unused option
- cdddd32b: Improve navbar UX for small viewports
- 6039d806: 📌 Pin `thebe` dependecies to `0.4.7`
- f0b52512: Renamed `Navigation` component and split for re-use in different (composed/multi-site) themes
- Updated dependencies [f0b52512]
- Updated dependencies [7d8819d8]
- Updated dependencies [2778ea6a]
- Updated dependencies [6039d806]
- Updated dependencies [d80bcce4]
- Updated dependencies [f0b52512]
- Updated dependencies [8e5320bb]
  - @myst-theme/frontmatter@0.10.0
  - myst-to-react@0.10.0
  - @myst-theme/jupyter@0.10.0
  - @myst-theme/common@0.10.0
  - @myst-theme/providers@0.10.0
  - @myst-theme/diagrams@0.10.0
  - myst-demo@0.10.0

## 0.9.10

### Patch Changes

- 54097c18: Upgrade to mystmd 1.3.0
- Updated dependencies [54097c18]
  - myst-to-react@0.9.10
  - myst-demo@0.9.10
  - @myst-theme/providers@0.9.10
  - @myst-theme/jupyter@0.9.10
  - @myst-theme/common@0.9.10
  - @myst-theme/frontmatter@0.9.10
  - @myst-theme/diagrams@0.9.10

## 0.9.9

### Patch Changes

- @myst-theme/providers@0.9.9
- @myst-theme/frontmatter@0.9.9
- @myst-theme/diagrams@0.9.9
- @myst-theme/jupyter@0.9.9
- @myst-theme/common@0.9.9
- myst-to-react@0.9.9
- myst-demo@0.9.9

## 0.9.8

### Patch Changes

- 52696b8e: Exporting additional components and hooks to help in user web theme development
- de79758a: Adding className props to enables precise control of units different grids
- 47dd42e3: Marking the opinionated SkipToArticle component as deprecated in favor of a configurable SkipTo component
- Updated dependencies [37751810]
  - myst-to-react@0.9.8
  - @myst-theme/providers@0.9.8
  - @myst-theme/frontmatter@0.9.8
  - @myst-theme/diagrams@0.9.8
  - @myst-theme/jupyter@0.9.8
  - @myst-theme/common@0.9.8
  - myst-demo@0.9.8

## 0.9.7

### Patch Changes

- @myst-theme/providers@0.9.7
- @myst-theme/frontmatter@0.9.7
- @myst-theme/diagrams@0.9.7
- @myst-theme/jupyter@0.9.7
- @myst-theme/common@0.9.7
- myst-to-react@0.9.7
- myst-demo@0.9.7

## 0.9.6

### Patch Changes

- Updated dependencies [e96a3810]
  - myst-to-react@0.9.6
  - @myst-theme/providers@0.9.6
  - @myst-theme/frontmatter@0.9.6
  - @myst-theme/diagrams@0.9.6
  - @myst-theme/jupyter@0.9.6
  - @myst-theme/common@0.9.6
  - myst-demo@0.9.6

## 0.9.5

### Patch Changes

- 1169041e: Update `myst-*` and `thebe-*` deps
- e3ab7cd3: Add footnotes to bottom of page in addition to hover
- a6b01523: Mark ArticlePage as deprecated
- d95786c9: The backmatter parts did not have a key, leading to a react error message
- Updated dependencies [1169041e]
- Updated dependencies [e3ab7cd3]
- Updated dependencies [0f053224]
  - myst-to-react@0.9.5
  - myst-demo@0.9.5
  - @myst-theme/providers@0.9.5
  - @myst-theme/jupyter@0.9.5
  - @myst-theme/common@0.9.5
  - @myst-theme/frontmatter@0.9.5
  - @myst-theme/diagrams@0.9.5

## 0.9.4

### Patch Changes

- Updated dependencies [c5b3ebec]
  - myst-to-react@0.9.4
  - @myst-theme/providers@0.9.4
  - @myst-theme/frontmatter@0.9.4
  - @myst-theme/diagrams@0.9.4
  - @myst-theme/jupyter@0.9.4
  - @myst-theme/common@0.9.4
  - myst-demo@0.9.4

## 0.9.3

### Patch Changes

- 2224feb9: Upgrade myst
- 6e45b03b: Change to NavLink provider for internal links
- Updated dependencies [2cae4c76]
- Updated dependencies [21f72bd5]
- Updated dependencies [0cea444f]
- Updated dependencies [2224feb9]
- Updated dependencies [d1d2b7f1]
- Updated dependencies [2cae4c76]
  - myst-to-react@0.9.3
  - @myst-theme/providers@0.9.3
  - @myst-theme/jupyter@0.9.3
  - @myst-theme/diagrams@0.9.3
  - myst-demo@0.9.3
  - @myst-theme/common@0.9.3
  - @myst-theme/frontmatter@0.9.3

## 0.9.2

### Patch Changes

- f4f41458: Updates to contrast and aria-labels
  - @myst-theme/providers@0.9.2
  - @myst-theme/frontmatter@0.9.2
  - @myst-theme/diagrams@0.9.2
  - @myst-theme/jupyter@0.9.2
  - @myst-theme/common@0.9.2
  - myst-to-react@0.9.2
  - myst-demo@0.9.2

## 0.9.1

### Patch Changes

- fbfb682b: Support numbered references
- 7eae252c: Upgrade MyST dependencies
- Updated dependencies [fbfb682b]
- Updated dependencies [7eae252c]
- Updated dependencies [7eae252c]
  - myst-to-react@0.9.1
  - myst-demo@0.9.1
  - @myst-theme/providers@0.9.1
  - @myst-theme/jupyter@0.9.1
  - @myst-theme/common@0.9.1
  - @myst-theme/frontmatter@0.9.1
  - @myst-theme/diagrams@0.9.1

## 0.9.0

### Minor Changes

- b59ddf0b: Migrated to meta helper functions to the Remix V2 pattern, old meta helpers functions are still available with a `_v1` suffix.

### Patch Changes

- 34f2a76b: Update packages
- Updated dependencies [407e054a]
- Updated dependencies [b59ddf0b]
- Updated dependencies [34f2a76b]
- Updated dependencies [9810bf7c]
  - myst-demo@0.9.0
  - @myst-theme/common@0.9.0
  - myst-to-react@0.9.0
  - @myst-theme/providers@0.9.0
  - @myst-theme/jupyter@0.9.0
  - @myst-theme/frontmatter@0.9.0
  - @myst-theme/diagrams@0.9.0

## 0.8.3

### Patch Changes

- 2a532d72: Add renderers as a prop to Document
- Updated dependencies [5ecc18e6]
- Updated dependencies [762fa839]
  - @myst-theme/common@0.8.3
  - myst-to-react@0.8.3
  - @myst-theme/providers@0.8.3
  - @myst-theme/frontmatter@0.8.3
  - @myst-theme/diagrams@0.8.3
  - @myst-theme/jupyter@0.8.3
  - myst-demo@0.8.3

## 0.8.2

### Patch Changes

- 4a438035: Ensure some parts are explicit (e.g. summary)
- 1e769a03: Improve the downloads
- 6f97346e: Update myst dependencies
- Updated dependencies [1e769a03]
- Updated dependencies [d824eed8]
- Updated dependencies [6f97346e]
  - @myst-theme/frontmatter@0.8.2
  - myst-to-react@0.8.2
  - myst-demo@0.8.2
  - @myst-theme/providers@0.8.2
  - @myst-theme/jupyter@0.8.2
  - @myst-theme/common@0.8.2
  - @myst-theme/diagrams@0.8.2

## 0.8.1

### Patch Changes

- bb0f4b2b: Update myst versions
- Updated dependencies [bb0f4b2b]
- Updated dependencies [bb0f4b2b]
- Updated dependencies [ef36c695]
  - @myst-theme/frontmatter@0.8.1
  - @myst-theme/common@0.8.1
  - myst-to-react@0.8.1
  - myst-demo@0.8.1
  - @myst-theme/providers@0.8.1
  - @myst-theme/jupyter@0.8.1
  - @myst-theme/diagrams@0.8.1

## 0.8.0

### Patch Changes

- Updated dependencies [6d116bda]
- Updated dependencies [da31e48f]
- Updated dependencies [a94ea93f]
  - myst-to-react@0.8.0
  - @myst-theme/frontmatter@0.8.0
  - myst-demo@0.8.0
  - @myst-theme/jupyter@0.8.0
  - @myst-theme/providers@0.8.0
  - @myst-theme/diagrams@0.8.0
  - @myst-theme/common@0.8.0

## 0.7.0

### Patch Changes

- 1c0444b0: Update to latest `thebe-*` packages, fixes jupyter-lite issues
- Updated dependencies [5dea885b]
- Updated dependencies [1c0444b0]
  - myst-to-react@0.7.0
  - @myst-theme/jupyter@0.7.0
  - myst-demo@0.7.0
  - @myst-theme/providers@0.7.0
  - @myst-theme/frontmatter@0.7.0
  - @myst-theme/diagrams@0.7.0
  - @myst-theme/common@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [947ddf37]
  - @myst-theme/jupyter@0.6.1
  - @myst-theme/providers@0.6.1
  - @myst-theme/frontmatter@0.6.1
  - @myst-theme/diagrams@0.6.1
  - @myst-theme/common@0.6.1
  - myst-to-react@0.6.1
  - myst-demo@0.6.1

## 0.6.0

### Patch Changes

- Updated dependencies [ffdae29e]
  - myst-to-react@0.6.0
  - @myst-theme/jupyter@0.6.0
  - myst-demo@0.6.0
  - @myst-theme/providers@0.6.0
  - @myst-theme/frontmatter@0.6.0
  - @myst-theme/diagrams@0.6.0
  - @myst-theme/common@0.6.0

## 0.5.22

### Patch Changes

- Updated dependencies [89d5489b]
- Updated dependencies [21d6dce0]
- Updated dependencies [227326af]
- Updated dependencies [993f4c3e]
- Updated dependencies [b7cbb592]
- Updated dependencies [a62438c7]
  - @myst-theme/common@0.5.22
  - myst-to-react@0.5.22
  - @myst-theme/frontmatter@0.5.22
  - @myst-theme/providers@0.5.22
  - @myst-theme/diagrams@0.5.22
  - @myst-theme/jupyter@0.5.22
  - myst-demo@0.5.22

## 0.5.21

### Patch Changes

- 92e1ea94: Upgrade to latest thebe, incorporating bug fixes and changes to saved session caching behaviour
- e84b56d7: Flex grow for article header
- Updated dependencies [92e1ea94]
- Updated dependencies [ea3bb2c8]
  - @myst-theme/jupyter@0.5.21
  - @myst-theme/providers@0.5.21
  - @myst-theme/frontmatter@0.5.21
  - @myst-theme/diagrams@0.5.21
  - @myst-theme/common@0.5.21
  - myst-to-react@0.5.21
  - myst-demo@0.5.21

## 0.5.20

### Patch Changes

- 6a820ae: Bump `thebe-*` packages, improves saved session keys for binder connections
- Updated dependencies [6a820ae]
  - @myst-theme/jupyter@0.5.20
  - @myst-theme/providers@0.5.20
  - @myst-theme/frontmatter@0.5.20
  - @myst-theme/diagrams@0.5.20
  - @myst-theme/common@0.5.20
  - myst-to-react@0.5.20
  - myst-demo@0.5.20

## 0.5.19

### Patch Changes

- 9bbf381: Fix article frontmatter in safari
- Updated dependencies [9bbf381]
  - @myst-theme/frontmatter@0.5.19
  - @myst-theme/providers@0.5.19
  - @myst-theme/diagrams@0.5.19
  - @myst-theme/jupyter@0.5.19
  - @myst-theme/common@0.5.19
  - myst-to-react@0.5.19
  - myst-demo@0.5.19

## 0.5.18

### Patch Changes

- 8fa48f9: bump `myst-*`
- Updated dependencies [8fa48f9]
- Updated dependencies [b6601f7]
- Updated dependencies [b6601f7]
  - myst-to-react@0.5.18
  - myst-demo@0.5.18
  - @myst-theme/providers@0.5.18
  - @myst-theme/jupyter@0.5.18
  - @myst-theme/common@0.5.18
  - @myst-theme/frontmatter@0.5.18
  - @myst-theme/diagrams@0.5.18

## 0.5.17

### Patch Changes

- b4eadf0: Updated thebe based compute integration including feature flags for compute related ui components
- e5fc635: Fix busy state on notebook compute toolbar buttons
- b4eadf0: Updated provider layout to ensure multi-project site support
- b4eadf0: Bumped `myst-*` dependencies
- e5fc635: Update to latest thebe which includes fixes to jupyterlite and use of the juptyerlab 4.0 components
- f52f47c: - Split up ConfiguredThebeServer provider moving ComputeOptions out allowing it to be higher up in the render tree.
  - `thebe-lite` bundle is now loaded when lite is enabled in frontmatter.
  - Added feature flags to enable different ui compute features.
  - fixed busy state on notebook error.
- Updated dependencies [b4eadf0]
- Updated dependencies [e5fc635]
- Updated dependencies [b4eadf0]
- Updated dependencies [b4eadf0]
- Updated dependencies [e5fc635]
- Updated dependencies [e5fc635]
- Updated dependencies [f52f47c]
  - @myst-theme/providers@0.5.17
  - @myst-theme/jupyter@0.5.17
  - myst-to-react@0.5.17
  - myst-demo@0.5.17
  - @myst-theme/common@0.5.17
  - @myst-theme/frontmatter@0.5.17
  - @myst-theme/diagrams@0.5.17

## 0.5.16

### Patch Changes

- d4631de: Update to remove myst-cli-utils
- Updated dependencies [d4631de]
  - myst-to-react@0.5.16
  - myst-demo@0.5.16
  - @myst-theme/providers@0.5.16
  - @myst-theme/jupyter@0.5.16
  - @myst-theme/common@0.5.16
  - @myst-theme/frontmatter@0.5.16
  - @myst-theme/diagrams@0.5.16

## 0.5.15

### Patch Changes

- 9f44076: Update myst deps
- 335c7d5: Add `outline_maxdepth` to document outline
- d21e6f2: Updates to myst and bug fix for myst-demo (clone for html output).
- Updated dependencies [9f44076]
- Updated dependencies [d21e6f2]
- Updated dependencies [acc8441]
  - myst-to-react@0.5.15
  - myst-demo@0.5.15
  - @myst-theme/providers@0.5.15
  - @myst-theme/jupyter@0.5.15
  - @myst-theme/common@0.5.15
  - @myst-theme/frontmatter@0.5.15
  - @myst-theme/diagrams@0.5.15

## 0.5.14

### Patch Changes

- 5889b1e: Improve backmatter styles
- de50fde: Allow executable code/output to be inside a figure
- 23b14dd: Move acknowledgements above data availability.
- Updated dependencies [8aa0be8]
- Updated dependencies [4d0448b]
- Updated dependencies [de50fde]
- Updated dependencies [92effe9]
  - @myst-theme/jupyter@0.5.14
  - myst-to-react@0.5.14
  - @myst-theme/providers@0.5.14
  - @myst-theme/frontmatter@0.5.14
  - @myst-theme/diagrams@0.5.14
  - @myst-theme/common@0.5.14
  - myst-demo@0.5.14

## 0.5.13

### Patch Changes

- b7bcab9: Update myst deps
- Updated dependencies [b7bcab9]
  - myst-to-react@0.5.13
  - myst-demo@0.5.13
  - @myst-theme/providers@0.5.13
  - @myst-theme/jupyter@0.5.13
  - @myst-theme/common@0.5.13
  - @myst-theme/frontmatter@0.5.13
  - @myst-theme/diagrams@0.5.13

## 0.5.12

### Patch Changes

- 392731e: Ensure baseurl is accounted for when the nav is opened
- d997102: Update packages to latest myst versions
- Updated dependencies [d997102]
  - myst-to-react@0.5.12
  - myst-demo@0.5.12
  - @myst-theme/providers@0.5.12
  - @myst-theme/jupyter@0.5.12
  - @myst-theme/common@0.5.12
  - @myst-theme/frontmatter@0.5.12
  - @myst-theme/diagrams@0.5.12

## 0.5.11

### Patch Changes

- 9f59645: Respect visibility: remove on blocks
- 9f59645: Get design fields from options
- Updated dependencies [bdfc143]
- Updated dependencies [6db9952]
- Updated dependencies [efceca7]
- Updated dependencies [9f59645]
- Updated dependencies [d812cf3]
- Updated dependencies [c4f154d]
  - myst-to-react@0.5.11
  - @myst-theme/jupyter@0.5.11
  - @myst-theme/common@0.5.11
  - @myst-theme/providers@0.5.11
  - @myst-theme/frontmatter@0.5.11
  - @myst-theme/diagrams@0.5.11
  - myst-demo@0.5.11

## 0.5.10

### Patch Changes

- Updated dependencies [ab46e84]
  - @myst-theme/jupyter@0.5.10
  - @myst-theme/providers@0.5.10
  - @myst-theme/frontmatter@0.5.10
  - @myst-theme/diagrams@0.5.10
  - @myst-theme/common@0.5.10
  - myst-to-react@0.5.10
  - myst-demo@0.5.10

## 0.5.9

### Patch Changes

- b86d16b: Update missing dependencies
- Updated dependencies [7520e66]
- Updated dependencies [bc17e8f]
- Updated dependencies [b86d16b]
- Updated dependencies [d31527b]
  - @myst-theme/providers@0.5.9
  - myst-to-react@0.5.9
  - @myst-theme/frontmatter@0.5.9
  - @myst-theme/diagrams@0.5.9
  - @myst-theme/jupyter@0.5.9
  - @myst-theme/common@0.5.9
  - myst-demo@0.5.9

## 0.5.8

### Patch Changes

- 8443761: Simplifications to skip-handler.
- 995ed63: Move teo ESM only
- Updated dependencies [995ed63]
  - myst-to-react@0.5.8
  - @myst-theme/frontmatter@0.5.8
  - myst-demo@0.5.8
  - @myst-theme/providers@0.5.8
  - @myst-theme/diagrams@0.5.8
  - @myst-theme/jupyter@0.5.8
  - @myst-theme/common@0.5.8

## 0.5.7

### Patch Changes

- 55f7d0f: Fix z-index bug from a11y reordering
- c3c8175: Update myst dependencies
- Updated dependencies [1d29272]
- Updated dependencies [42314ec]
- Updated dependencies [c3c8175]
- Updated dependencies [bf66da0]
  - myst-to-react@0.5.7
  - myst-demo@0.5.7
  - @myst-theme/providers@0.5.7
  - @myst-theme/jupyter@0.5.7
  - @myst-theme/common@0.5.7
  - @myst-theme/frontmatter@0.5.7
  - @myst-theme/diagrams@0.5.7

## 0.5.6

### Patch Changes

- e6c1ec89: Added ability to start thebe sessions for notebooks on the correct path such that relative importants and file loading will work. As a result base `myst` packages have also been upgraded, mainly for types so we can consume the new `location` field appropraitely, that holds the path information.
- Updated dependencies [e6c1ec89]
  - myst-to-react@0.5.6
  - myst-demo@0.5.6
  - @myst-theme/providers@0.5.6
  - @myst-theme/jupyter@0.5.6
  - @myst-theme/common@0.5.6
  - @myst-theme/frontmatter@0.5.6
  - @myst-theme/diagrams@0.5.6

## 0.5.5

### Patch Changes

- Updated dependencies [0a04c86]
- Updated dependencies [5489cf8]
  - @myst-theme/frontmatter@0.5.5
  - myst-demo@0.5.5
  - @myst-theme/providers@0.5.5
  - @myst-theme/diagrams@0.5.5
  - @myst-theme/jupyter@0.5.5
  - @myst-theme/common@0.5.5
  - myst-to-react@0.5.5

## 0.5.4

### Patch Changes

- 7a4d5a6: Add theme-top for articles with different offset or navigation height
- 7a4d5a6: Change the alignment of the articleheaders for different grids
- Updated dependencies [7a4d5a6]
  - @myst-theme/providers@0.5.4
  - @myst-theme/jupyter@0.5.4
  - @myst-theme/frontmatter@0.5.4
  - @myst-theme/diagrams@0.5.4
  - @myst-theme/common@0.5.4
  - myst-to-react@0.5.4
  - myst-demo@0.5.4

## 0.5.3

### Patch Changes

- f03b062: Add an inline table of contents for use in other themes
- 9def296: Hover on supporting documents
- 56430d7: Allow to toggle theme in the article header
- 2158b57: Improve layout for article header with banner
- 88097cf: Update icon sizes to be explicit rather than class names
- Updated dependencies [1948a7a]
- Updated dependencies [1948a7a]
- Updated dependencies [88097cf]
- Updated dependencies [25ac213]
- Updated dependencies [1948a7a]
  - @myst-theme/jupyter@0.5.3
  - @myst-theme/common@0.5.3
  - @myst-theme/frontmatter@0.5.3
  - myst-demo@0.5.3
  - @myst-theme/providers@0.5.3
  - myst-to-react@0.5.3
  - @myst-theme/diagrams@0.5.3

## 0.5.2

### Patch Changes

- 7d2fb88: Updated `thebe` packages to `0.3.2`
- 723224f: Add abstract and keywords components
- Updated dependencies [7d2fb88]
  - @myst-theme/jupyter@0.5.2
  - @myst-theme/providers@0.5.2
  - @myst-theme/frontmatter@0.5.2
  - @myst-theme/diagrams@0.5.2
  - @myst-theme/common@0.5.2
  - myst-to-react@0.5.2
  - myst-demo@0.5.2

## 0.5.1

### Patch Changes

- 4701ce8: Change height intersect calculation for `useOutlineHeight` to include container offset.
- 4701ce8: Add supporting documents export from MyST Site
- 4701ce8: Allow document outline to have children
- 4701ce8: Remove the minimum height from the banner
- d98221f: Add `children` and `className` to `ArticleHeader`
- Updated dependencies [f8ab986]
- Updated dependencies [f8ab986]
  - @myst-theme/jupyter@0.5.1
  - @myst-theme/providers@0.5.1
  - @myst-theme/frontmatter@0.5.1
  - @myst-theme/diagrams@0.5.1
  - @myst-theme/common@0.5.1
  - myst-to-react@0.5.1
  - myst-demo@0.5.1

## 0.5.0

### Patch Changes

- 0536fa7: Rename styles to allow for additional grid systems:
  - `article-grid-gap` to `grid-gap`
  - `article-subgrid-gap` to `subgrid-gap`

- 0536fa7: Add ArticleHeader component to site
- 0536fa7: Add grid-system provider
- Updated dependencies [d7f88f9]
- Updated dependencies [0536fa7]
  - @myst-theme/frontmatter@0.5.0
  - @myst-theme/providers@0.5.0
  - @myst-theme/diagrams@0.5.0
  - @myst-theme/jupyter@0.5.0
  - @myst-theme/common@0.5.0
  - myst-to-react@0.5.0
  - myst-demo@0.5.0

## 0.4.2

### Patch Changes

- 03538542: Upgrade myst packages to 1.1.8
- bbf6a237: Add abstract to book theme through an option in site: showAbstract
- 28a0445c: Footer link blocks hidden if there aren't any!
- ed137448: Remove abbr elements from the document outline
- Updated dependencies [ad81cea5]
- Updated dependencies [03538542]
- Updated dependencies [8f5a310d]
  - @myst-theme/jupyter@0.4.2
  - myst-to-react@0.4.2
  - myst-demo@0.4.2
  - @myst-theme/providers@0.4.2
  - @myst-theme/common@0.4.2
  - @myst-theme/frontmatter@0.4.2
  - @myst-theme/diagrams@0.4.2

## 0.4.1

### Patch Changes

- 56523c92: Move types to @myst-theme/common
- Updated dependencies [56523c92]
  - @myst-theme/providers@0.4.1
  - @myst-theme/common@0.4.1
  - @myst-theme/frontmatter@0.4.1
  - @myst-theme/diagrams@0.4.1
  - @myst-theme/jupyter@0.4.1
  - myst-to-react@0.4.1
  - myst-demo@0.4.1

## 0.4.0

### Minor Changes

- 8a4106cd: Update to myst renderer as a react component

### Patch Changes

- 92d9179d: Add site level options for hiding the footerlinks or document outline
- f61e188e: Add placeholders to packages
- 02158b75: Add banners and change article theme
- d714469a: Updates to myst-common dependencies
- 88aa3183: Add Jupyter error tray for notebook execution errors
- Updated dependencies [b2010904]
- Updated dependencies [0b363794]
- Updated dependencies [8a4106cd]
- Updated dependencies [92d9179d]
- Updated dependencies [f61e188e]
- Updated dependencies [476a7153]
- Updated dependencies [68f67c45]
- Updated dependencies [02158b75]
- Updated dependencies [02158b75]
- Updated dependencies [d714469a]
- Updated dependencies [88aa3183]
- Updated dependencies [dd2acd3f]
  - myst-to-react@0.4.0
  - @myst-theme/jupyter@0.4.0
  - myst-demo@0.4.0
  - @myst-theme/providers@0.4.0
  - @myst-theme/diagrams@0.4.0
  - @myst-theme/frontmatter@0.4.0

## 0.3.8

### Patch Changes

- 4f898a5a: Hide compute controls and figure decoration when thebe is not enabled but still show minimal links to source notebooks.
- d18c793d: Fix busy state in thebe
- Updated dependencies [4f898a5a]
- Updated dependencies [d18c793d]
  - @myst-theme/jupyter@0.3.8
  - @myst-theme/providers@0.3.8
  - @myst-theme/frontmatter@0.3.8
  - @myst-theme/diagrams@0.3.8
  - myst-to-react@0.3.8
  - myst-demo@0.3.8

## 0.3.7

### Patch Changes

- Updated dependencies [d21b095c]
  - @myst-theme/jupyter@0.3.7
  - @myst-theme/providers@0.3.7
  - @myst-theme/frontmatter@0.3.7
  - @myst-theme/diagrams@0.3.7
  - myst-to-react@0.3.7
  - myst-demo@0.3.7

## 0.3.6

### Patch Changes

- Updated dependencies [36b86b05]
  - @myst-theme/jupyter@0.3.6
  - @myst-theme/providers@0.3.6
  - @myst-theme/frontmatter@0.3.6
  - @myst-theme/diagrams@0.3.6
  - myst-to-react@0.3.6
  - myst-demo@0.3.6

## 0.3.5

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @myst-theme/jupyter@0.3.5
  - @myst-theme/providers@0.3.5
  - @myst-theme/frontmatter@0.3.5
  - @myst-theme/diagrams@0.3.5
  - myst-to-react@0.3.5
  - myst-demo@0.3.5

## 0.3.4

### Patch Changes

- b81068ec: Updates for Jupyter
- b81068ec: Fix the table of contents indentation
- Updated dependencies [b81068ec]
  - myst-to-react@0.3.4
  - @myst-theme/jupyter@0.3.4
  - @myst-theme/providers@0.3.4
  - @myst-theme/frontmatter@0.3.4
  - @myst-theme/diagrams@0.3.4
  - myst-demo@0.3.4

## 0.3.3

### Patch Changes

- fe11cb1c: Add logo_dark as a template option
- Add a status indicator for binder/jupyterlite
- Updated dependencies [beee0d67]
- Updated dependencies [162c9eff]
- Updated dependencies [162c9eff]
- Updated dependencies
  - @myst-theme/jupyter@0.3.3
  - myst-demo@0.3.3
  - myst-to-react@0.3.3
  - @myst-theme/providers@0.3.3
  - @myst-theme/frontmatter@0.3.3
  - @myst-theme/diagrams@0.3.3

## 0.3.2

### Patch Changes

- Updated dependencies [69d0d701]
  - myst-demo@0.3.2
  - @myst-theme/providers@0.3.2
  - @myst-theme/frontmatter@0.3.2
  - @myst-theme/diagrams@0.3.2
  - @myst-theme/jupyter@0.3.2
  - myst-to-react@0.3.2

## 0.3.1

### Patch Changes

- 27c412c3: upgraded to thebe 0.2.2
- Updated dependencies [27c412c3]
- Updated dependencies [069b1da0]
  - @myst-theme/jupyter@0.3.1
  - @myst-theme/providers@0.3.1
  - @myst-theme/frontmatter@0.3.1
  - @myst-theme/diagrams@0.3.1
  - myst-to-react@0.3.1
  - myst-demo@0.3.1

## 0.3.0

### Minor Changes

- 6404d386: Update to myst v1 release (ESM)

### Patch Changes

- 2a522516: Footer links for single project mode
- 981c3f22: max-width on table of contents
- Updated dependencies [981c3f22]
- Updated dependencies [6404d386]
  - myst-to-react@0.3.0
  - myst-demo@0.3.0
  - @myst-theme/providers@0.3.0
  - @myst-theme/jupyter@0.3.0
  - @myst-theme/diagrams@0.3.0
  - @myst-theme/frontmatter@0.3.0

## 0.2.10

### Patch Changes

- 6b937110: Do not shrink arrows in footer
- 067280cb: Upgrades to myst parsers and frontmatter
- 54efc13a: Use short title in navigation elements when available
- Updated dependencies [067280cb]
- Updated dependencies [f3cdccd5]
- Updated dependencies [f9729bd3]
- Updated dependencies [f3cdccd5]
- Updated dependencies [f397bb2d]
  - myst-to-react@0.2.10
  - myst-demo@0.2.10
  - @myst-theme/providers@0.2.10
  - @myst-theme/jupyter@0.2.10
  - @myst-theme/frontmatter@0.2.10
  - @myst-theme/diagrams@0.2.10

## 0.2.9

### Patch Changes

- 64d16438: Allow document outline to have override for selectors
- 58ef28ff: Update spacing for footer and sub-article grids
- 64d16438: Document outline only picks H1-H4
- Updated dependencies [58ef28ff]
- Updated dependencies [58ef28ff]
  - @myst-theme/frontmatter@0.2.9
  - @myst-theme/providers@0.2.9
  - @myst-theme/diagrams@0.2.9
  - @myst-theme/jupyter@0.2.9
  - myst-to-react@0.2.9
  - myst-demo@0.2.9

## 0.2.8

### Patch Changes

- Updated dependencies [bab1c8ca]
- Updated dependencies [194936be]
  - myst-to-react@0.2.8
  - @myst-theme/providers@0.2.8
  - @myst-theme/frontmatter@0.2.8
  - @myst-theme/diagrams@0.2.8
  - @myst-theme/jupyter@0.2.8
  - myst-demo@0.2.8

## 0.2.7

### Patch Changes

- c5aeda42: Replace the url with the current hash for cross references and document outlines
- Updated dependencies [d759a2b1]
- Updated dependencies [8003d1d1]
- Updated dependencies [c5aeda42]
- Updated dependencies [941b59cd]
- Updated dependencies [3420bb75]
- Updated dependencies [116cb0a0]
- Updated dependencies [415180df]
  - myst-to-react@0.2.7
  - @myst-theme/jupyter@0.2.7
  - @myst-theme/providers@0.2.7
  - @myst-theme/frontmatter@0.2.7
  - @myst-theme/diagrams@0.2.7
  - myst-demo@0.2.7

## 0.2.6

### Patch Changes

- 7adbb049: Fix margins on admonitions and site footer
- Updated dependencies [4c9b763a]
- Updated dependencies [4c9b763a]
- Updated dependencies [ab65900d]
- Updated dependencies [7adbb049]
  - myst-to-react@0.2.6
  - @myst-theme/providers@0.2.6
  - @myst-theme/frontmatter@0.2.6
  - @myst-theme/diagrams@0.2.6
  - @myst-theme/jupyter@0.2.6
  - myst-demo@0.2.6

## 0.2.5

### Patch Changes

- 4232ab31: Move to hover links rather than click links
- Updated dependencies [4232ab31]
- Updated dependencies [f2a69cab]
  - myst-to-react@0.2.5
  - @myst-theme/jupyter@0.2.5
  - @myst-theme/providers@0.2.5
  - @myst-theme/frontmatter@0.2.5
  - @myst-theme/diagrams@0.2.5
  - myst-demo@0.2.5

## 0.2.4

### Patch Changes

- 30ae97c2: Document outline takes up height when it has no children
- Updated dependencies [98b77049]
  - myst-to-react@0.2.4
  - @myst-theme/providers@0.2.4
  - @myst-theme/frontmatter@0.2.4
  - @myst-theme/diagrams@0.2.4
  - @myst-theme/jupyter@0.2.4
  - myst-demo@0.2.4

## 0.2.3

### Patch Changes

- c6b967ef: Update the CDN data provider to account for no project slug
- Updated dependencies [aaa79100]
  - myst-to-react@0.2.3
  - @myst-theme/providers@0.2.3
  - @myst-theme/frontmatter@0.2.3
  - @myst-theme/diagrams@0.2.3
  - @myst-theme/jupyter@0.2.3
  - myst-demo@0.2.3

## 0.2.2

### Patch Changes

- 7f1c7257: Add the project slug to the page loader on cdn
  - @myst-theme/providers@0.2.2
  - @myst-theme/frontmatter@0.2.2
  - @myst-theme/diagrams@0.2.2
  - @myst-theme/jupyter@0.2.2
  - myst-to-react@0.2.2
  - myst-demo@0.2.2

## 0.2.1

### Patch Changes

- Updated dependencies [4f90db5e]
- Updated dependencies [d3c1038b]
  - myst-to-react@0.2.1
  - @myst-theme/providers@0.2.1
  - @myst-theme/frontmatter@0.2.1
  - @myst-theme/diagrams@0.2.1
  - @myst-theme/jupyter@0.2.1
  - myst-demo@0.2.1

## 0.2.0

### Patch Changes

- e8802ba1: Modify article theme to only serve one project with no project slug
- e8802ba1: Add new baseurl provider and remove previous one in article references provider
- e8802ba1: Consume dataUrl directly rather than imlpicitly constructing with appened .json
- e8802ba1: Make the table of contents require a specific project slug
- e8802ba1: Improve error message and remove debug error boundary
- Updated dependencies [f23d39ee]
- Updated dependencies [dc9fd53a]
- Updated dependencies [a61aa03a]
- Updated dependencies
- Updated dependencies [e8802ba1]
- Updated dependencies [a61aa03a]
- Updated dependencies [feef2132]
- Updated dependencies [e8802ba1]
- Updated dependencies [e8802ba1]
- Updated dependencies [feef2132]
- Updated dependencies [c0f13f88]
- Updated dependencies [957cb230]
  - myst-to-react@0.2.0
  - @myst-theme/frontmatter@0.2.0
  - @myst-theme/providers@0.2.0
  - myst-demo@0.2.0
  - @myst-theme/diagrams@0.2.0
  - @myst-theme/jupyter@0.2.0

## 0.1.38

### Patch Changes

- 26b0cb87: Be more defensive about code cell children
- f7571c49: Use link providers in more places
- 6da29408: Rearrange deployment of sites
- 269a487f: Fade in the footer and table of contents
- 923cbbf3: Upgrade useNavigation from useTransition
- Updated dependencies [8615bb06]
- Updated dependencies [75a1bc79]
- Updated dependencies [06b83f08]
  - @myst-theme/providers@0.1.38
  - @myst-theme/frontmatter@0.1.38
  - @myst-theme/diagrams@0.1.38
  - @myst-theme/jupyter@0.1.38
  - myst-to-react@0.1.38
  - myst-demo@0.1.38

## 0.1.37

### Patch Changes

- ae4848dd: Add Thebe to theme
- Updated dependencies [0858c076]
- Updated dependencies [ae4848dd]
  - myst-to-react@0.1.37
  - @myst-theme/frontmatter@0.1.37
  - @myst-theme/providers@0.1.37
  - @myst-theme/jupyter@0.1.37
  - @myst-theme/diagrams@0.1.37
  - myst-demo@0.1.37

## 0.1.36

### Patch Changes

- 147dc2c5: Update navigation and spacing for outline and toc
- 5feddf51: Treeshake @heroicons
- b7012467: Backdrop on the nav needs to exclude the top-nav.
- 82cf01f5: Change the default site from dark nav to white nav
- 8af808bf: Remove css updates for document nav and outline from React state

  ```tsx
  const { container, toc } = useSidebarHeight(top);

  // Update the nav and article, removing the height
  <Navigation sidebarRef={toc} ... />
  <article ref={container} ... />
  ```

- Updated dependencies [4ad8313a]
- Updated dependencies [5feddf51]
- Updated dependencies [fa347259]
- Updated dependencies [43e26206]
  - myst-to-react@0.1.36
  - @myst-theme/jupyter@0.1.36
  - @myst-theme/frontmatter@0.1.36
  - myst-demo@0.1.36
  - @myst-theme/providers@0.1.36
  - @myst-theme/diagrams@0.1.36

## 0.1.35

### Patch Changes

- Updated dependencies
  - myst-demo@0.1.35
  - @myst-theme/providers@0.1.35
  - @myst-theme/frontmatter@0.1.35
  - @myst-theme/diagrams@0.1.35
  - @myst-theme/jupyter@0.1.35
  - myst-to-react@0.1.35

## 0.1.34

### Patch Changes

- f125d15: Update packages to latest versions. Add JATS support.
- Updated dependencies [f125d15]
- Updated dependencies [f125d15]
  - myst-to-react@0.1.34
  - myst-demo@0.1.34
  - @myst-theme/providers@0.1.34
  - @myst-theme/jupyter@0.1.34
  - @myst-theme/frontmatter@0.1.34
  - @myst-theme/diagrams@0.1.34

## 0.1.33

### Patch Changes

- Updated dependencies [3927ed5]
  - myst-demo@0.1.33
  - @myst-theme/providers@0.1.33
  - @myst-theme/frontmatter@0.1.33
  - @myst-theme/diagrams@0.1.33
  - @myst-theme/jupyter@0.1.33
  - myst-to-react@0.1.33

## 0.1.32

### Patch Changes

- Updated dependencies [8da3c65]
- Updated dependencies [ae5b378]
- Updated dependencies [cc5a023]
  - @myst-theme/frontmatter@0.1.32
  - myst-to-react@0.1.32
  - myst-demo@0.1.32
  - @myst-theme/providers@0.1.32
  - @myst-theme/diagrams@0.1.32
  - @myst-theme/jupyter@0.1.32

## 0.1.31

### Patch Changes

- Updated dependencies [1c05efd]
  - myst-to-react@0.1.31
  - @myst-theme/frontmatter@0.1.31
  - @myst-theme/providers@0.1.31
  - @myst-theme/diagrams@0.1.31
  - @myst-theme/jupyter@0.1.31
  - myst-demo@0.1.31

## 0.1.30

### Patch Changes

- e35e10e: Update packages (especially headlessui)
- Updated dependencies [f03ceba]
- Updated dependencies [e35e10e]
  - @myst-theme/jupyter@0.1.30
  - myst-to-react@0.1.30
  - @myst-theme/frontmatter@0.1.30
  - myst-demo@0.1.30
  - @myst-theme/providers@0.1.30
  - @myst-theme/diagrams@0.1.30

## 0.1.29

### Patch Changes

- 6db4d05: Show all references should be on one line!
- d60aa6a: Overflow in document outline
- 3c12c67: Update CDN server to allow for different hosts
  - @myst-theme/providers@0.1.29
  - @myst-theme/frontmatter@0.1.29
  - @myst-theme/diagrams@0.1.29
  - @myst-theme/jupyter@0.1.29
  - myst-to-react@0.1.29
  - myst-demo@0.1.29

## 0.1.28

### Patch Changes

- cdd10c3: Fix nav on smaller screens
- Updated dependencies [50529e0]
- Updated dependencies [aceee8a]
- Updated dependencies [aceee8a]
- Updated dependencies [229720c]
- Updated dependencies [4b57aa3]
  - @myst-theme/frontmatter@0.1.28
  - myst-demo@0.1.28
  - @myst-theme/providers@0.1.28
  - @myst-theme/diagrams@0.1.28
  - @myst-theme/jupyter@0.1.28
  - myst-to-react@0.1.28

## 0.1.27

### Patch Changes

- 6083890: Upgrade myst to v0.1.17
- Updated dependencies [7eec01a]
- Updated dependencies [e1ecd26]
- Updated dependencies [6083890]
- Updated dependencies [0faf722]
  - myst-to-react@0.1.27
  - myst-demo@0.1.27
  - @myst-theme/providers@0.1.27
  - @myst-theme/jupyter@0.1.27
  - @myst-theme/frontmatter@0.1.27
  - @myst-theme/diagrams@0.1.27

## 0.1.26

### Patch Changes

- 3790356: Update mobile navigation
  - @myst-theme/providers@0.1.26
  - @myst-theme/frontmatter@0.1.26
  - @myst-theme/diagrams@0.1.26
  - @myst-theme/jupyter@0.1.26
  - myst-to-react@0.1.26
  - myst-demo@0.1.26

## 0.1.25

### Patch Changes

- ca93d93: Improve the document outline
- 28fc827: Update components to new myst-parser
- Updated dependencies [4e20392]
- Updated dependencies [d221bf9]
- Updated dependencies [28fc827]
- Updated dependencies [a3399e5]
  - myst-to-react@0.1.25
  - myst-demo@0.1.25
  - @myst-theme/providers@0.1.25
  - @myst-theme/jupyter@0.1.25
  - @myst-theme/frontmatter@0.1.25
  - @myst-theme/diagrams@0.1.25

## 0.1.24

### Patch Changes

- f3479f7: Introduce a grid-system
- 5312cde: Inline the TOC and document outline styles for now
- Updated dependencies [8d14293]
- Updated dependencies [f3479f7]
- Updated dependencies [530037b]
- Updated dependencies [2bba655]
- Updated dependencies [db27a90]
- Updated dependencies [2b4e2ab]
- Updated dependencies [8d14293]
- Updated dependencies [e90b43e]
- Updated dependencies [1979ca2]
  - @myst-theme/frontmatter@0.1.24
  - myst-to-react@0.1.24
  - @myst-theme/providers@0.1.24
  - @myst-theme/diagrams@0.1.24
  - @myst-theme/jupyter@0.1.24
  - myst-demo@0.1.24

## 0.1.23

### Patch Changes

- f100460: Remove Curvenote branding and allow it to be passed in
- 1db7188: Strange bug in active theme, add spaces around the created class as a temporary fix to allow the classes to move through
- Updated dependencies [ce48dce]
- Updated dependencies [21302d9]
- Updated dependencies [fddad13]
  - myst-to-react@0.1.23
  - @myst-theme/frontmatter@0.1.23
  - @myst-theme/providers@0.1.23
  - @myst-theme/diagrams@0.1.23
  - @myst-theme/jupyter@0.1.23
  - myst-demo@0.1.23

## 0.1.22

### Patch Changes

- b314737: Remove specific curvenote redux handlers
- Updated dependencies [b314737]
- Updated dependencies [b314737]
  - @myst-theme/jupyter@0.1.22
  - myst-to-react@0.1.22
  - @myst-theme/providers@0.1.22
  - @myst-theme/frontmatter@0.1.22
  - @myst-theme/diagrams@0.1.22
  - myst-demo@0.1.22

## 0.0.20

### Patch Changes

- 90ffec2: Allow for the short_title to be shown in the navigation
- 90ffec2: Updates to myst dependencies
- Updated dependencies [7aae603]
- Updated dependencies [90ffec2]
  - myst-demo@0.1.21
  - myst-to-react@0.1.21
  - @myst-theme/providers@0.1.21
  - @myst-theme/jupyter@0.0.3
  - @myst-theme/diagrams@0.1.2
  - @myst-theme/frontmatter@0.1.21

## 0.0.19

### Patch Changes

- 5ccf410: Update @curvenote/connect to 0.0.7
- 5ccf410: Move to nbtx, remove @curvenote/blocks
- Updated dependencies [5ccf410]
- Updated dependencies [5ccf410]
  - @myst-theme/jupyter@0.0.2

## 0.0.18

### Patch Changes

- Updates for repackaging for jupyterlab-myst
- Updated dependencies
  - myst-to-react@0.1.20
  - @myst-theme/frontmatter@0.1.20
  - myst-demo@0.1.20

## 0.0.17

### Patch Changes

- ba0424a: Upgrade heroicons to v2
- Updated dependencies
- Updated dependencies [ba0424a]
  - myst-to-react@0.1.19
  - @myst-theme/frontmatter@0.1.19
  - myst-demo@0.1.19

## 0.0.16

### Patch Changes

- 59d1788: Expose functions for updating links in the same way as the Curvenote CDN
- 4a8a317: Improve imports and update CI to test typescript compiling
- a19e590: Move Bibliography to @curvenote/site
- Updated dependencies [a19e590]
- Updated dependencies [a19e590]
- Updated dependencies [59d1788]
- Updated dependencies [4a8a317]
- Updated dependencies [a19e590]
  - @myst-theme/providers@0.0.16
  - @curvenote/icons@0.0.3
  - myst-to-react@0.1.18

## 0.0.15

### Patch Changes

- 7f11596: Deduplicate SiteConfig, SiteManifest types/validation
- b69bf21: Allow top navigation to have external links
- Updated dependencies [c268ff6]
- Updated dependencies [b96c7a4]
- Updated dependencies [438cb2d]
- Updated dependencies [7f11596]
  - myst-to-react@0.1.16
  - @curvenote/blocks@1.5.15
  - @curvenote/site-common@0.0.15
  - @myst-theme/providers@0.0.15

## 0.0.14

### Patch Changes

- The package myst-utils was renamed to myst-common, we missed registering this by 7 hours. Super annoying, but it needs a bump across all packages.
- Updated dependencies
  - @curvenote/blocks@1.5.15
  - @curvenote/icons@0.0.3
  - myst-to-react@0.1.15
  - @curvenote/site-common@0.0.14
  - @myst-theme/providers@0.0.14

## 0.0.13

### Patch Changes

- 0dd8b4c: Improve the contrast of the document outline items
- Updated dependencies [327c19c]
- Updated dependencies [abe8ac0]
- Updated dependencies [de062e5]
- Updated dependencies [edf10cd]
- Updated dependencies [edf10cd]
  - myst-to-react@0.1.14
  - @curvenote/site-common@0.0.13
  - @myst-theme/providers@0.0.13

## 0.0.12

### Patch Changes

- Updated dependencies [b63638b]
- Updated dependencies [b63638b]
- Updated dependencies [b63638b]
- Updated dependencies [b63638b]
  - myst-to-react@0.1.13
  - @myst-theme/providers@0.0.12
  - @curvenote/site-common@0.0.12

## 0.0.11

### Patch Changes

- Updated dependencies [4b5a4c9]
  - @curvenote/site-common@0.0.11
  - @myst-theme/providers@0.0.11

## 0.0.10

### Patch Changes

- 58adf87: Added consistent-type-imports eslint rule
- Updated dependencies [58adf87]
- Updated dependencies [9ae455e]
  - @curvenote/blocks@1.5.14
  - myst-to-react@0.1.11
  - @curvenote/site-common@0.0.10
  - @myst-theme/providers@0.0.10

## 0.0.9

### Patch Changes

- e29e889: Add blocks to monorepo, improve linting for development in other monorepos
- Updated dependencies [e29e889]
- Updated dependencies [b1efcf6]
  - @curvenote/blocks@1.5.13
  - @curvenote/site-common@0.0.9
  - myst-to-react@0.1.10
  - @myst-theme/providers@0.0.9

## 0.0.8

### Patch Changes

- 3d68483: Update to mystjs 0.0.13
- Updated dependencies [3d68483]
  - myst-to-react@0.1.8
  - @curvenote/site-common@0.0.8
  - @myst-theme/providers@0.0.8

## 0.0.7

### Patch Changes

- 01f73de: - `include` added as a directive
  - `tab-set` and `tab-item` added as directives
- Updated dependencies [01f73de]
- Updated dependencies [3f8249c]
- Updated dependencies [bc337d0]
  - myst-to-react@0.1.6
  - @myst-theme/providers@0.0.7
  - @curvenote/site-common@0.0.7

## 0.0.6

### Patch Changes

- a41df47: Update table of contents to allow not setting a baseurl
  - @curvenote/site-common@0.0.6
  - @myst-theme/providers@0.0.6

## 0.0.5

### Patch Changes

- 1b23694: Update typescript and @curvenote/blocks
- Updated dependencies [0a1509c]
- Updated dependencies [1b23694]
  - @curvenote/blocks@1.5.9
  - @curvenote/icons@0.0.2
  - myst-to-react@0.1.5
  - @curvenote/site-common@0.0.5
  - @myst-theme/providers@0.0.5

## 0.0.4

### Patch Changes

- 7da0e71: Add options of `excludeIndex` and `explicitIndex` to `getSiteSlugs`
  - @curvenote/site-common@0.0.4
  - @myst-theme/providers@0.0.4

## 0.0.3

### Patch Changes

- c02461d: Expose `thumbnailOptimized` on the config passed to the renderer
- 9390ea2: Add accessibility screen-reader support for logo text
- 3fe3e21: 👓 Improve contrast on blue text
- Updated dependencies [c02461d]
- Updated dependencies [3fe3e21]
  - @curvenote/site-common@0.0.3
  - myst-to-react@0.1.4
  - @myst-theme/providers@0.0.3

## 0.0.2

### Patch Changes

- Updated dependencies [45e7cb6]
  - myst-to-react@0.1.2
  - @curvenote/site-common@0.0.2
  - @myst-theme/providers@0.0.2
