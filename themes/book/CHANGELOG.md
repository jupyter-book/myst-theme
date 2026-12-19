# @myst-theme/book

## 2.2.0

### Minor Changes

- f16be6b: Add theme extensions

### Patch Changes

- 1ed7a7d: Fix handling of base URL for action links
- 7c96b97: Accept a Plausible script URL in `analytics_plausible`
- 9837e5a: Update provider usages
- 466fd32: Eject entrypoints for react-router
- Updated dependencies [649f75d]
- Updated dependencies [f16be6b]
- Updated dependencies [ee6252a]
- Updated dependencies [657480f]
- Updated dependencies [44cadfb]
- Updated dependencies [1ed7a7d]
- Updated dependencies [7c96b97]
- Updated dependencies [833f729]
- Updated dependencies [9837e5a]
- Updated dependencies [f8202cc]
  - @myst-theme/frontmatter@2.2.0
  - @myst-theme/federation-browser@0.2.0
  - @myst-theme/federation-node@0.2.0
  - @myst-theme/federation@0.2.0
  - @myst-theme/common@2.2.0
  - @myst-theme/site@2.2.0
  - myst-to-react@2.2.0
  - @myst-theme/styles@2.2.0
  - @myst-theme/jupyter@2.2.0
  - @myst-theme/providers@2.2.0
  - @myst-theme/anywidget@2.2.0
  - @myst-theme/icons@2.2.0
  - @myst-theme/landing-pages@2.2.0
  - @myst-theme/search@2.2.0
  - @myst-theme/search-minisearch@2.2.0

## 2.1.1

### Patch Changes

- 10ff3a2: Add pre-render concurrency control
- Updated dependencies [10ff3a2]
  - @myst-theme/prerender@0.3.0
  - @myst-theme/providers@2.1.1
  - @myst-theme/frontmatter@2.1.1
  - @myst-theme/jupyter@2.1.1
  - @myst-theme/site@2.1.1
  - @myst-theme/styles@2.1.1
  - @myst-theme/common@2.1.1
  - @myst-theme/icons@2.1.1
  - @myst-theme/search@2.1.1
  - @myst-theme/search-minisearch@2.1.1
  - @myst-theme/landing-pages@2.1.1
  - @myst-theme/anywidget@2.1.1
  - myst-to-react@2.1.1

## 2.1.0

### Minor Changes

- c3e99b4: Bump minimim versions

### Patch Changes

- Updated dependencies [f3f6317]
- Updated dependencies [e38a25a]
- Updated dependencies [c3e99b4]
  - @myst-theme/site@2.1.0
  - @myst-theme/prerender@0.2.0
  - @myst-theme/landing-pages@2.1.0
  - myst-to-react@2.1.0
  - @myst-theme/frontmatter@2.1.0
  - @myst-theme/anywidget@2.1.0
  - @myst-theme/providers@2.1.0
  - @myst-theme/jupyter@2.1.0
  - @myst-theme/common@2.1.0
  - @myst-theme/search@2.1.0
  - @myst-theme/styles@2.1.0
  - @myst-theme/icons@2.1.0
  - @myst-theme/search-minisearch@2.1.0

## 2.0.0

### Major Changes

- ced8bde: Drop support for React 16/17 & upgrade to React Router 8

### Minor Changes

- 54f4d2c: Add a breadcrumb trail above the page title in the book theme.
  It lists the page's ancestors from the table of contents.
  Fix a small vertical misalignment between the left sidebar, page content, and right outline.

### Patch Changes

- 5fcfdbd: Fix base url handling of server (not HTML renderer)
- 23817b1: Add fatal error when using theme to build under old mystmd
- 80688e2: Add redirects
- 8cfa737: Remove public serving
- Updated dependencies [54f4d2c]
- Updated dependencies [ced8bde]
- Updated dependencies [93f6065]
- Updated dependencies [80688e2]
- Updated dependencies [ea3ed7d]
- Updated dependencies [1c50887]
  - @myst-theme/common@2.0.0
  - @myst-theme/frontmatter@2.0.0
  - @myst-theme/site@2.0.0
  - @myst-theme/landing-pages@2.0.0
  - myst-to-react@2.0.0
  - @myst-theme/anywidget@2.0.0
  - @myst-theme/prerender@0.1.0
  - @myst-theme/providers@2.0.0
  - @myst-theme/jupyter@2.0.0
  - @myst-theme/icons@2.0.0
  - @myst-theme/styles@2.0.0
  - @myst-theme/search@2.0.0
  - @myst-theme/search-minisearch@2.0.0

## 1.4.1

### Patch Changes

- @myst-theme/providers@1.4.1
- @myst-theme/frontmatter@1.4.1
- @myst-theme/jupyter@1.4.1
- @myst-theme/site@1.4.1
- @myst-theme/styles@1.4.1
- @myst-theme/common@1.4.1
- @myst-theme/icons@1.4.1
- @myst-theme/search@1.4.1
- @myst-theme/search-minisearch@1.4.1
- @myst-theme/landing-pages@1.4.1
- @myst-theme/anywidget@1.4.1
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
- 623f66d: 📦 Move to React 19 and update `peerDependencies`
- Updated dependencies [168e19b]
- Updated dependencies [87f3ee3]
- Updated dependencies [9c21b77]
- Updated dependencies [e923170]
- Updated dependencies [623f66d]
- Updated dependencies [6498c64]
- Updated dependencies [babfb2f]
  - @myst-theme/providers@1.4.0
  - @myst-theme/site@1.4.0
  - @myst-theme/styles@1.4.0
  - myst-to-react@1.4.0
  - @myst-theme/frontmatter@1.4.0
  - @myst-theme/icons@1.4.0
  - @myst-theme/jupyter@1.4.0
  - @myst-theme/landing-pages@1.4.0
  - @myst-theme/anywidget@1.4.0
  - @myst-theme/common@1.4.0
  - @myst-theme/search@1.4.0
  - @myst-theme/search-minisearch@1.4.0

## 1.3.1

### Patch Changes

- 273f75c: Serve static files by relaying past routing
- Updated dependencies [007795e]
- Updated dependencies [e9aee3a]
- Updated dependencies [4095409]
- Updated dependencies [02c8537]
  - @myst-theme/site@1.3.1
  - @myst-theme/styles@1.3.1
  - @myst-theme/providers@1.3.1
  - @myst-theme/jupyter@1.3.1
  - @myst-theme/common@1.3.1
  - @myst-theme/icons@1.3.1
  - @myst-theme/landing-pages@1.3.1

## 1.3.0

### Patch Changes

- Updated dependencies [3aaa57d]
- Updated dependencies [df76193]
- Updated dependencies [9e431a9]
- Updated dependencies [b1f5ae4]
- Updated dependencies [1cc84ae]
  - @myst-theme/styles@1.3.0
  - @myst-theme/jupyter@1.3.0
  - @myst-theme/providers@1.3.0
  - @myst-theme/site@1.3.0
  - @myst-theme/common@1.3.0
  - @myst-theme/icons@1.3.0
  - @myst-theme/landing-pages@1.3.0

## 1.2.2

### Patch Changes

- @myst-theme/providers@1.2.2
- @myst-theme/jupyter@1.2.2
- @myst-theme/site@1.2.2
- @myst-theme/styles@1.2.2
- @myst-theme/common@1.2.2
- @myst-theme/icons@1.2.2
- @myst-theme/landing-pages@1.2.2

## 1.2.1

### Patch Changes

- Updated dependencies [eed55ed]
- Updated dependencies [c7164c8]
- Updated dependencies [0888410]
- Updated dependencies [472220e]
  - @myst-theme/site@1.2.1
  - @myst-theme/jupyter@1.2.1
  - @myst-theme/styles@1.2.1
  - @myst-theme/providers@1.2.1
  - @myst-theme/common@1.2.1
  - @myst-theme/icons@1.2.1
  - @myst-theme/landing-pages@1.2.1

## 1.2.0

### Patch Changes

- ee2d127: ✨ Add navbar_end part in navbar UI
- Updated dependencies [f5e7528]
- Updated dependencies [9ecc788]
- Updated dependencies [f908854]
- Updated dependencies [ee2d127]
  - @myst-theme/site@1.2.0
  - @myst-theme/styles@1.2.0
  - @myst-theme/providers@1.2.0
  - @myst-theme/jupyter@1.2.0
  - @myst-theme/common@1.2.0
  - @myst-theme/icons@1.2.0
  - @myst-theme/landing-pages@1.2.0

## 1.1.4

### Patch Changes

- @myst-theme/providers@1.1.4
- @myst-theme/jupyter@1.1.4
- @myst-theme/site@1.1.4
- @myst-theme/styles@1.1.4
- @myst-theme/common@1.1.4
- @myst-theme/icons@1.1.4
- @myst-theme/landing-pages@1.1.4

## 1.1.3

### Patch Changes

- be43281: Fix bug with trailing slash in URLs
- Updated dependencies [be43281]
- Updated dependencies [a8b0c87]
  - @myst-theme/common@1.1.3
  - @myst-theme/providers@1.1.3
  - @myst-theme/site@1.1.3
  - @myst-theme/jupyter@1.1.3
  - @myst-theme/styles@1.1.3
  - @myst-theme/icons@1.1.3
  - @myst-theme/landing-pages@1.1.3

## 1.1.2

### Patch Changes

- 192a1b0: Use parent width instead of screen size for page components to fix overflow
- c3c427d: Add alt text for logo
- Updated dependencies [a569399]
- Updated dependencies [2208b1e]
- Updated dependencies [192a1b0]
- Updated dependencies [c3c427d]
  - @myst-theme/site@1.1.2
  - @myst-theme/common@1.1.2
  - @myst-theme/providers@1.1.2
  - @myst-theme/jupyter@1.1.2
  - @myst-theme/styles@1.1.2
  - @myst-theme/icons@1.1.2
  - @myst-theme/landing-pages@1.1.2

## 1.1.1

### Patch Changes

- Updated dependencies [f722531]
  - @myst-theme/site@1.1.1
  - @myst-theme/providers@1.1.1
  - @myst-theme/jupyter@1.1.1
  - @myst-theme/styles@1.1.1
  - @myst-theme/common@1.1.1
  - @myst-theme/icons@1.1.1
  - @myst-theme/landing-pages@1.1.1

## 1.1.0

### Patch Changes

- 9538e88: Use `npm ci` instead of `npm install` for themes
- c519f9b: Standardize link styles
- Updated dependencies [e213587]
- Updated dependencies [37fa906]
- Updated dependencies [9d1a6d3]
- Updated dependencies [fd4708d]
- Updated dependencies [cbe05f1]
- Updated dependencies [c519f9b]
- Updated dependencies [20e0e66]
  - @myst-theme/site@1.1.0
  - @myst-theme/styles@1.1.0
  - @myst-theme/providers@1.1.0
  - @myst-theme/jupyter@1.1.0
  - @myst-theme/common@1.1.0
  - @myst-theme/icons@1.1.0
  - @myst-theme/landing-pages@1.1.0

## 1.0.1

### Patch Changes

- c3c9e19: Use of `migrate()` updates to ensure full pass-through of the `PageLoader` data. At the moment `myst-migrate` only deals with `mdast` but in will likely deal with the entire page, this change enables that.
- Updated dependencies [92adc7d]
- Updated dependencies [796a556]
- Updated dependencies [c863568]
- Updated dependencies [796a556]
  - @myst-theme/jupyter@1.0.1
  - @myst-theme/providers@1.0.1
  - @myst-theme/site@1.0.1
  - @myst-theme/common@1.0.1
  - @myst-theme/styles@1.0.1
  - @myst-theme/icons@1.0.1
  - @myst-theme/landing-pages@1.0.1

## 1.0.0

### Major Changes

- 16a3bc8: Updates the theme to accept a new AST structure for notebook output. These changes are not backwards compatible, and after this change, only the new AST structure is supported. Meaning, content upgrades are required to use the new themes. See https://github.com/jupyter-book/mystmd/pull/1903 for related AST changes.

### Patch Changes

- Updated dependencies [16a3bc8]
- Updated dependencies [bd19488]
  - @myst-theme/jupyter@1.0.0
  - @myst-theme/common@1.0.0
  - @myst-theme/styles@1.0.0
  - @myst-theme/providers@1.0.0
  - @myst-theme/site@1.0.0
  - @myst-theme/icons@1.0.0
  - @myst-theme/landing-pages@1.0.0

## 0.18.0

### Minor Changes

- 762ab04: Add banner component

### Patch Changes

- 7c3dafa: Add visual warning when no CSS is present
- c6699ff: Add hide_authors handling
- b5a3495: Add project.parts.primary_sidebar_footer option
- c2480db: Pull footer and banner parts from site as well as project
- 60cca10: Adjust the primary sidebar height and positioning when banner is displayed.

  Also expose the banner state for other components to use.

- Updated dependencies [dee582b]
- Updated dependencies [3a334e5]
- Updated dependencies [c6699ff]
- Updated dependencies [b5a3495]
- Updated dependencies [ef1b152]
- Updated dependencies [60cca10]
- Updated dependencies [7190e6c]
  - @myst-theme/landing-pages@0.18.0
  - @myst-theme/jupyter@0.18.0
  - @myst-theme/common@0.18.0
  - @myst-theme/icons@0.18.0
  - @myst-theme/site@0.18.0
  - @myst-theme/providers@0.18.0
  - @myst-theme/styles@0.18.0

## 0.17.1

### Patch Changes

- 4ee2d3f: Changes to DOM ordering to ensure that `main` encloses `article` and that there is only one `main` on a page in both themes.
- Updated dependencies [b61c5ec]
- Updated dependencies [630812f]
- Updated dependencies [4ee2d3f]
- Updated dependencies [8981edd]
  - @myst-theme/site@0.17.1
  - @myst-theme/providers@0.17.1
  - @myst-theme/jupyter@0.17.1
  - @myst-theme/styles@0.17.1
  - @myst-theme/common@0.17.1
  - @myst-theme/icons@0.17.1
  - @myst-theme/landing-pages@0.17.1

## 0.17.0

### Minor Changes

- e6921c2: Allow overriding URL that navigation bar logo links to.

### Patch Changes

- 2049d12: Upgrade to mystmd 1.5.1
- Updated dependencies [e6921c2]
- Updated dependencies [2049d12]
- Updated dependencies [eb484d9]
  - @myst-theme/site@0.17.0
  - @myst-theme/landing-pages@0.17.0
  - @myst-theme/providers@0.17.0
  - @myst-theme/jupyter@0.17.0
  - @myst-theme/common@0.17.0
  - @myst-theme/styles@0.17.0
  - @myst-theme/icons@0.17.0

## 0.16.0

### Minor Changes

- 8fba231: Render external URLs in table of contents

### Patch Changes

- 208c87e: Fix primary sidebar & header not showing navigation buttons correctly when ToC is hidden
- Updated dependencies [8fba231]
- Updated dependencies [208c87e]
- Updated dependencies [d2415a1]
- Updated dependencies [05945ec]
- Updated dependencies [e2fa549]
  - @myst-theme/providers@0.16.0
  - @myst-theme/common@0.16.0
  - @myst-theme/site@0.16.0
  - @myst-theme/jupyter@0.16.0
  - @myst-theme/styles@0.16.0
  - @myst-theme/landing-pages@0.16.0
  - @myst-theme/icons@0.16.0

## 0.15.2

### Patch Changes

- ca43b5f: Remove spurious comma
  - @myst-theme/providers@0.15.2
  - @myst-theme/jupyter@0.15.2
  - @myst-theme/site@0.15.2
  - @myst-theme/styles@0.15.2
  - @myst-theme/common@0.15.2
  - @myst-theme/icons@0.15.2
  - @myst-theme/landing-pages@0.15.2

## 0.15.1

### Patch Changes

- 6ccc951: Add ability to set a site-wide footer
  - @myst-theme/providers@0.15.1
  - @myst-theme/jupyter@0.15.1
  - @myst-theme/site@0.15.1
  - @myst-theme/styles@0.15.1
  - @myst-theme/common@0.15.1
  - @myst-theme/icons@0.15.1
  - @myst-theme/landing-pages@0.15.1

## 0.15.0

### Patch Changes

- Updated dependencies [b356191]
- Updated dependencies [e1a4c8b]
  - @myst-theme/landing-pages@0.15.0
  - @myst-theme/styles@0.15.0
  - @myst-theme/site@0.15.0
  - @myst-theme/providers@0.15.0
  - @myst-theme/jupyter@0.15.0
  - @myst-theme/common@0.15.0
  - @myst-theme/icons@0.15.0

## 0.14.3

### Patch Changes

- b84cf8f: Move favicon/styles from LinkFunciton to React.
- Updated dependencies [b84cf8f]
- Updated dependencies [b84cf8f]
- Updated dependencies [ad50711]
  - @myst-theme/site@0.14.3
  - @myst-theme/landing-pages@0.14.3
  - @myst-theme/providers@0.14.3
  - @myst-theme/jupyter@0.14.3
  - @myst-theme/styles@0.14.3
  - @myst-theme/common@0.14.3
  - @myst-theme/icons@0.14.3

## 0.14.2

### Patch Changes

- Updated dependencies [a46ef25]
- Updated dependencies [5af4e8d]
- Updated dependencies [c742ca6]
  - @myst-theme/landing-pages@0.14.2
  - @myst-theme/jupyter@0.14.2
  - @myst-theme/providers@0.14.2
  - @myst-theme/site@0.14.2
  - @myst-theme/styles@0.14.2
  - @myst-theme/common@0.14.2
  - @myst-theme/icons@0.14.2

## 0.14.1

### Patch Changes

- Updated dependencies [6cd2bbe]
  - @myst-theme/jupyter@0.14.1
  - @myst-theme/providers@0.14.1
  - @myst-theme/site@0.14.1
  - @myst-theme/styles@0.14.1
  - @myst-theme/common@0.14.1
  - @myst-theme/icons@0.14.1

## 0.14.0

### Patch Changes

- 0c5f40a: Move ContentBlocks to MyST
- b0b67b6: Update to myst 1.3.24
- 0ae2575: Add support for custom CSS styles
- Updated dependencies [9be227d]
- Updated dependencies [0c5f40a]
- Updated dependencies [0c5f40a]
- Updated dependencies [0c5f40a]
- Updated dependencies [0c5f40a]
- Updated dependencies [b0b67b6]
- Updated dependencies [0c5f40a]
- Updated dependencies [0ae2575]
  - @myst-theme/styles@0.14.0
  - @myst-theme/site@0.14.0
  - @myst-theme/providers@0.14.0
  - @myst-theme/jupyter@0.14.0
  - @myst-theme/common@0.14.0
  - @myst-theme/icons@0.14.0

## 0.13.7

### Patch Changes

- Updated dependencies [098de07]
- Updated dependencies [013cfeb]
  - @myst-theme/common@0.13.7
  - @myst-theme/providers@0.13.7
  - @myst-theme/jupyter@0.13.7
  - @myst-theme/site@0.13.7
  - @myst-theme/styles@0.13.7
  - @myst-theme/icons@0.13.7

## 0.13.6

### Patch Changes

- e65d974: Bump all myst and thebe package versions
- Updated dependencies [e65d974]
- Updated dependencies [c2db8fb]
- Updated dependencies [e65d974]
  - @myst-theme/common@0.13.6
  - @myst-theme/site@0.13.6
  - @myst-theme/styles@0.13.6
  - @myst-theme/providers@0.13.6
  - @myst-theme/jupyter@0.13.6
  - @myst-theme/icons@0.13.6

## 0.13.5

### Patch Changes

- Updated dependencies [815265f]
- Updated dependencies [5311b9d]
- Updated dependencies [40572ab]
- Updated dependencies [ceb8196]
- Updated dependencies [a88fac6]
- Updated dependencies [7dedad3]
  - @myst-theme/site@0.13.5
  - @myst-theme/jupyter@0.13.5
  - @myst-theme/providers@0.13.5
  - @myst-theme/styles@0.13.5
  - @myst-theme/common@0.13.5
  - @myst-theme/icons@0.13.5

## 0.13.4

### Patch Changes

- fde7014: Update favicon links for build time fetches
- Updated dependencies [cc7e94b]
  - @myst-theme/site@0.13.4
  - @myst-theme/providers@0.13.4
  - @myst-theme/jupyter@0.13.4
  - @myst-theme/styles@0.13.4
  - @myst-theme/common@0.13.4
  - @myst-theme/icons@0.13.4

## 0.13.3

### Patch Changes

- 653bd6c: Support url slugs with multiple path segments
- Updated dependencies [8971790]
- Updated dependencies [653bd6c]
  - @myst-theme/site@0.13.3
  - @myst-theme/common@0.13.3
  - @myst-theme/providers@0.13.3
  - @myst-theme/jupyter@0.13.3
  - @myst-theme/styles@0.13.3
  - @myst-theme/icons@0.13.3

## 0.13.2

### Patch Changes

- a2e58e5: Update to mystmd 1.3.13
- Updated dependencies [a2e58e5]
- Updated dependencies [a2e58e5]
  - @myst-theme/common@0.13.2
  - @myst-theme/providers@0.13.2
  - @myst-theme/jupyter@0.13.2
  - @myst-theme/site@0.13.2
  - @myst-theme/styles@0.13.2
  - @myst-theme/icons@0.13.2

## 0.13.1

### Patch Changes

- 4d55ef2: Support parts mdast trees in page frontmatter
- Updated dependencies [348bf3b]
- Updated dependencies [4d55ef2]
- Updated dependencies [d175a30]
- Updated dependencies [23e9f9a]
  - @myst-theme/styles@0.13.1
  - @myst-theme/providers@0.13.1
  - @myst-theme/common@0.13.1
  - @myst-theme/site@0.13.1
  - @myst-theme/jupyter@0.13.1
  - @myst-theme/icons@0.13.1

## 0.13.0

### Minor Changes

- 336e47b: Add `myst.search.json` routing

### Patch Changes

- 336e47b: Update the search template options
- ab19540: 🔍 Make document outline collapsible
- 2cb619f: Remote CDN and theme button for the article theme
- 06d5fb3: Per page options for the site
- Updated dependencies [336e47b]
- Updated dependencies [ab19540]
  - @myst-theme/site@0.13.0
  - @myst-theme/providers@0.13.0
  - @myst-theme/jupyter@0.13.0
  - @myst-theme/styles@0.13.0
  - @myst-theme/common@0.13.0
  - @myst-theme/icons@0.13.0

## 0.12.0

### Patch Changes

- 3ae88e1: Grow TOC on narrow screens
- Updated dependencies [3ae88e1]
- Updated dependencies [a76b8f1]
- Updated dependencies [58d8756]
  - @myst-theme/providers@0.12.0
  - @myst-theme/site@0.12.0
  - @myst-theme/jupyter@0.12.0
  - @myst-theme/styles@0.12.0
  - @myst-theme/common@0.12.0
  - @myst-theme/icons@0.12.0

## 0.11.0

### Patch Changes

- 6ca6dbbb: Prepare for Remix v2
- 844dbe3f: Updates to myst
- Updated dependencies [6ca6dbbb]
- Updated dependencies [844dbe3f]
- Updated dependencies [ed5a7f66]
  - @myst-theme/site@0.11.0
  - @myst-theme/providers@0.11.0
  - @myst-theme/jupyter@0.11.0
  - @myst-theme/common@0.11.0
  - @myst-theme/styles@0.11.0
  - @myst-theme/icons@0.11.0

## 0.10.0

### Patch Changes

- f0b52512: Some alignment fixes, leaving more control over content top alignment to the theme
- 61e24ace: Hide TOC hamburger when TOC is hidden, remove unused option
- f0b52512: Renamed `Navigation` component and split for re-use in different (composed/multi-site) themes
- f0b52512: Rework TOC to PrimarySidebar
- Updated dependencies [a438bba1]
- Updated dependencies [f0b52512]
- Updated dependencies [61e24ace]
- Updated dependencies [d4e240a6]
- Updated dependencies [cdddd32b]
- Updated dependencies [6039d806]
- Updated dependencies [f0b52512]
- Updated dependencies [f0b52512]
- Updated dependencies [f0b52512]
  - @myst-theme/site@0.10.0
  - @myst-theme/styles@0.10.0
  - @myst-theme/jupyter@0.10.0
  - @myst-theme/common@0.10.0
  - @myst-theme/providers@0.10.0
  - @myst-theme/icons@0.10.0

## 0.9.10

### Patch Changes

- 54097c18: Upgrade to mystmd 1.3.0
- Updated dependencies [54097c18]
  - @myst-theme/providers@0.9.10
  - @myst-theme/jupyter@0.9.10
  - @myst-theme/common@0.9.10
  - @myst-theme/site@0.9.10
  - @myst-theme/styles@0.9.10
  - @myst-theme/icons@0.9.10

## 0.9.9

### Patch Changes

- Updated dependencies [929f161b]
  - @myst-theme/styles@0.9.9
  - @myst-theme/providers@0.9.9
  - @myst-theme/jupyter@0.9.9
  - @myst-theme/site@0.9.9
  - @myst-theme/common@0.9.9
  - @myst-theme/icons@0.9.9

## 0.9.8

### Patch Changes

- 63095934: Fix position of secondary sidebar during scrolling
- Updated dependencies [ba28db7e]
- Updated dependencies [52696b8e]
- Updated dependencies [de79758a]
- Updated dependencies [47dd42e3]
  - @myst-theme/styles@0.9.8
  - @myst-theme/site@0.9.8
  - @myst-theme/providers@0.9.8
  - @myst-theme/jupyter@0.9.8
  - @myst-theme/common@0.9.8
  - @myst-theme/icons@0.9.8

## 0.9.7

### Patch Changes

- Updated dependencies [583a185c]
  - @myst-theme/styles@0.9.7
  - @myst-theme/providers@0.9.7
  - @myst-theme/jupyter@0.9.7
  - @myst-theme/site@0.9.7
  - @myst-theme/common@0.9.7
  - @myst-theme/icons@0.9.7

## 0.9.6

### Patch Changes

- Updated dependencies [1b763c36]
  - @myst-theme/styles@0.9.6
  - @myst-theme/providers@0.9.6
  - @myst-theme/jupyter@0.9.6
  - @myst-theme/site@0.9.6
  - @myst-theme/common@0.9.6
  - @myst-theme/icons@0.9.6

## 0.9.5

### Patch Changes

- 1169041e: Update `myst-*` and `thebe-*` deps
- e3ab7cd3: Add footnotes to bottom of page in addition to hover
- 44b38217: Support inline navigation
- Updated dependencies [1169041e]
- Updated dependencies [e3ab7cd3]
- Updated dependencies [a6b01523]
- Updated dependencies [cf97680e]
- Updated dependencies [d95786c9]
  - @myst-theme/providers@0.9.5
  - @myst-theme/jupyter@0.9.5
  - @myst-theme/common@0.9.5
  - @myst-theme/site@0.9.5
  - @myst-theme/styles@0.9.5
  - @myst-theme/icons@0.9.5

## 0.9.4

### Patch Changes

- @myst-theme/providers@0.9.4
- @myst-theme/jupyter@0.9.4
- @myst-theme/site@0.9.4
- @myst-theme/styles@0.9.4
- @myst-theme/common@0.9.4
- @myst-theme/icons@0.9.4

## 0.9.3

### Patch Changes

- 2224feb9: Upgrade myst
- Updated dependencies [2cae4c76]
- Updated dependencies [21f72bd5]
- Updated dependencies [2224feb9]
- Updated dependencies [6e45b03b]
  - @myst-theme/providers@0.9.3
  - @myst-theme/jupyter@0.9.3
  - @myst-theme/common@0.9.3
  - @myst-theme/site@0.9.3
  - @myst-theme/styles@0.9.3
  - @myst-theme/icons@0.9.3

## 0.9.2

### Patch Changes

- Updated dependencies [f4f41458]
  - @myst-theme/site@0.9.2
  - @myst-theme/styles@0.9.2
  - @myst-theme/providers@0.9.2
  - @myst-theme/jupyter@0.9.2
  - @myst-theme/common@0.9.2
  - @myst-theme/icons@0.9.2

## 0.9.1

### Patch Changes

- fbfb682b: Support numbered references
- 7eae252c: Upgrade MyST dependencies
- 7eae252c: Add more permissive cors to page json responses
- 7eae252c: Serve myst.xref.json from book theme
- Updated dependencies [fbfb682b]
- Updated dependencies [7eae252c]
  - @myst-theme/site@0.9.1
  - @myst-theme/styles@0.9.1
  - @myst-theme/providers@0.9.1
  - @myst-theme/jupyter@0.9.1
  - @myst-theme/common@0.9.1
  - @myst-theme/icons@0.9.1

## 0.9.0

### Patch Changes

- 36282f20: Bug in page frontmatter being undefined
- b59ddf0b: Migrated to V2 Remix meta function pattern
- 34f2a76b: Update packages
- Updated dependencies [b59ddf0b]
- Updated dependencies [34f2a76b]
  - @myst-theme/common@0.9.0
  - @myst-theme/site@0.9.0
  - @myst-theme/providers@0.9.0
  - @myst-theme/jupyter@0.9.0
  - @myst-theme/styles@0.9.0
  - @myst-theme/icons@0.9.0

## 0.8.3

### Patch Changes

- 5ecc18e6: Add favicon
- Updated dependencies [2a532d72]
- Updated dependencies [5ecc18e6]
  - @myst-theme/site@0.8.3
  - @myst-theme/common@0.8.3
  - @myst-theme/providers@0.8.3
  - @myst-theme/jupyter@0.8.3
  - @myst-theme/styles@0.8.3
  - @myst-theme/icons@0.8.3

## 0.8.2

### Patch Changes

- 6f97346e: Update myst dependencies
- Updated dependencies [4a438035]
- Updated dependencies [1e769a03]
- Updated dependencies [6f97346e]
  - @myst-theme/site@0.8.2
  - @myst-theme/providers@0.8.2
  - @myst-theme/jupyter@0.8.2
  - @myst-theme/common@0.8.2
  - @myst-theme/styles@0.8.2
  - @myst-theme/icons@0.8.2

## 0.8.1

### Patch Changes

- bb0f4b2b: Add downloads to supersede exports
- bb0f4b2b: Update myst versions
- Updated dependencies [bb0f4b2b]
- Updated dependencies [bb0f4b2b]
  - @myst-theme/common@0.8.1
  - @myst-theme/providers@0.8.1
  - @myst-theme/jupyter@0.8.1
  - @myst-theme/site@0.8.1
  - @myst-theme/styles@0.8.1
  - @myst-theme/icons@0.8.1

## 0.8.0

### Patch Changes

- da31e48f: Update for latest myst versions
- Updated dependencies [a94ea93f]
  - @myst-theme/jupyter@0.8.0
  - @myst-theme/site@0.8.0
  - @myst-theme/providers@0.8.0
  - @myst-theme/styles@0.8.0
  - @myst-theme/common@0.8.0
  - @myst-theme/icons@0.8.0

## 0.7.0

### Patch Changes

- Updated dependencies [5dea885b]
- Updated dependencies [1c0444b0]
  - @myst-theme/styles@0.7.0
  - @myst-theme/jupyter@0.7.0
  - @myst-theme/site@0.7.0
  - @myst-theme/providers@0.7.0
  - @myst-theme/common@0.7.0
  - @myst-theme/icons@0.7.0

## 0.6.1

### Patch Changes

- Updated dependencies [947ddf37]
  - @myst-theme/jupyter@0.6.1
  - @myst-theme/providers@0.6.1
  - @myst-theme/site@0.6.1
  - @myst-theme/styles@0.6.1
  - @myst-theme/common@0.6.1
  - @myst-theme/icons@0.6.1

## 0.6.0

### Patch Changes

- @myst-theme/jupyter@0.6.0
- @myst-theme/site@0.6.0
- @myst-theme/providers@0.6.0
- @myst-theme/styles@0.6.0
- @myst-theme/common@0.6.0
- @myst-theme/icons@0.6.0

## 0.5.22

### Patch Changes

- 89d5489b: Support twitter as site option
- Updated dependencies [89d5489b]
  - @myst-theme/common@0.5.22
  - @myst-theme/providers@0.5.22
  - @myst-theme/jupyter@0.5.22
  - @myst-theme/site@0.5.22
  - @myst-theme/styles@0.5.22
  - @myst-theme/icons@0.5.22

## 0.5.21

### Patch Changes

- Updated dependencies [92e1ea94]
- Updated dependencies [e84b56d7]
- Updated dependencies [ea3bb2c8]
  - @myst-theme/jupyter@0.5.21
  - @myst-theme/site@0.5.21
  - @myst-theme/providers@0.5.21
  - @myst-theme/styles@0.5.21
  - @myst-theme/common@0.5.21
  - @myst-theme/icons@0.5.21

## 0.5.20

### Patch Changes

- Updated dependencies [6a820ae]
  - @myst-theme/jupyter@0.5.20
  - @myst-theme/site@0.5.20
  - @myst-theme/providers@0.5.20
  - @myst-theme/styles@0.5.20
  - @myst-theme/common@0.5.20
  - @myst-theme/icons@0.5.20

## 0.5.19

### Patch Changes

- Updated dependencies [9bbf381]
  - @myst-theme/site@0.5.19
  - @myst-theme/providers@0.5.19
  - @myst-theme/jupyter@0.5.19
  - @myst-theme/styles@0.5.19
  - @myst-theme/common@0.5.19
  - @myst-theme/icons@0.5.19

## 0.5.18

### Patch Changes

- 8fa48f9: bump `myst-*`
- Updated dependencies [8fa48f9]
  - @myst-theme/providers@0.5.18
  - @myst-theme/jupyter@0.5.18
  - @myst-theme/common@0.5.18
  - @myst-theme/site@0.5.18
  - @myst-theme/styles@0.5.18
  - @myst-theme/icons@0.5.18

## 0.5.17

### Patch Changes

- b4eadf0: Updated thebe based compute integration including feature flags for compute related ui components
- b4eadf0: Updated provider layout to ensure multi-project site support
- b4eadf0: Bumped `myst-*` dependencies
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
  - @myst-theme/site@0.5.17
  - @myst-theme/common@0.5.17
  - @myst-theme/styles@0.5.17
  - @myst-theme/icons@0.5.17

## 0.5.16

### Patch Changes

- d4631de: Update to remove myst-cli-utils
- Updated dependencies [d4631de]
  - @myst-theme/providers@0.5.16
  - @myst-theme/jupyter@0.5.16
  - @myst-theme/common@0.5.16
  - @myst-theme/site@0.5.16
  - @myst-theme/styles@0.5.16
  - @myst-theme/icons@0.5.16

## 0.5.15

### Patch Changes

- 9f44076: Update myst deps
- 335c7d5: Add `outline_maxdepth` to document outline
- d21e6f2: Updates to myst and bug fix for myst-demo (clone for html output).
- Updated dependencies [9f44076]
- Updated dependencies [335c7d5]
- Updated dependencies [d21e6f2]
- Updated dependencies [acc8441]
  - @myst-theme/providers@0.5.15
  - @myst-theme/jupyter@0.5.15
  - @myst-theme/common@0.5.15
  - @myst-theme/site@0.5.15
  - @myst-theme/styles@0.5.15
  - @myst-theme/icons@0.5.15

## 0.5.14

### Patch Changes

- Updated dependencies [8aa0be8]
- Updated dependencies [5889b1e]
- Updated dependencies [de50fde]
- Updated dependencies [23b14dd]
  - @myst-theme/jupyter@0.5.14
  - @myst-theme/site@0.5.14
  - @myst-theme/providers@0.5.14
  - @myst-theme/styles@0.5.14
  - @myst-theme/common@0.5.14
  - @myst-theme/icons@0.5.14

## 0.5.13

### Patch Changes

- b7bcab9: Update myst deps
- Updated dependencies [b7bcab9]
  - @myst-theme/providers@0.5.13
  - @myst-theme/jupyter@0.5.13
  - @myst-theme/common@0.5.13
  - @myst-theme/site@0.5.13
  - @myst-theme/styles@0.5.13
  - @myst-theme/icons@0.5.13

## 0.5.12

### Patch Changes

- d997102: Update packages to latest myst versions
- Updated dependencies [392731e]
- Updated dependencies [d997102]
  - @myst-theme/site@0.5.12
  - @myst-theme/providers@0.5.12
  - @myst-theme/jupyter@0.5.12
  - @myst-theme/common@0.5.12
  - @myst-theme/styles@0.5.12
  - @myst-theme/icons@0.5.12

## 0.5.11

### Patch Changes

- 9f59645: Get design fields from options
- Updated dependencies [9f59645]
- Updated dependencies [efceca7]
- Updated dependencies [9f59645]
- Updated dependencies [9f59645]
  - @myst-theme/site@0.5.11
  - @myst-theme/jupyter@0.5.11
  - @myst-theme/common@0.5.11
  - @myst-theme/providers@0.5.11
  - @myst-theme/styles@0.5.11
  - @myst-theme/icons@0.5.11

## 0.5.10

### Patch Changes

- Updated dependencies [ab46e84]
  - @myst-theme/jupyter@0.5.10
  - @myst-theme/providers@0.5.10
  - @myst-theme/site@0.5.10
  - @myst-theme/styles@0.5.10
  - @myst-theme/common@0.5.10
  - @myst-theme/icons@0.5.10

## 0.5.9

### Patch Changes

- Updated dependencies [7520e66]
- Updated dependencies [bc17e8f]
- Updated dependencies [b86d16b]
  - @myst-theme/providers@0.5.9
  - @myst-theme/styles@0.5.9
  - @myst-theme/site@0.5.9
  - @myst-theme/jupyter@0.5.9
  - @myst-theme/common@0.5.9
  - @myst-theme/icons@0.5.9

## 0.5.8

### Patch Changes

- 995ed63: Move teo ESM only
- Updated dependencies [8443761]
- Updated dependencies [995ed63]
  - @myst-theme/site@0.5.8
  - @myst-theme/providers@0.5.8
  - @myst-theme/jupyter@0.5.8
  - @myst-theme/icons@0.5.8
  - @myst-theme/styles@0.5.8
  - @myst-theme/common@0.5.8

## 0.5.7

### Patch Changes

- c3c8175: Update myst dependencies
- Updated dependencies [55f7d0f]
- Updated dependencies [c3c8175]
- Updated dependencies [bf66da0]
  - @myst-theme/site@0.5.7
  - @myst-theme/providers@0.5.7
  - @myst-theme/jupyter@0.5.7
  - @myst-theme/common@0.5.7
  - @myst-theme/styles@0.5.7
  - @myst-theme/icons@0.5.7

## 0.5.6

### Patch Changes

- e6c1ec89: Added ability to start thebe sessions for notebooks on the correct path such that relative importants and file loading will work. As a result base `myst` packages have also been upgraded, mainly for types so we can consume the new `location` field appropraitely, that holds the path information.
- Updated dependencies [e6c1ec89]
  - @myst-theme/providers@0.5.6
  - @myst-theme/jupyter@0.5.6
  - @myst-theme/common@0.5.6
  - @myst-theme/site@0.5.6
  - @myst-theme/styles@0.5.6
  - @myst-theme/icons@0.5.6

## 0.5.5

### Patch Changes

- e8f58e7: Bring back outline hiding
  - @myst-theme/providers@0.5.5
  - @myst-theme/jupyter@0.5.5
  - @myst-theme/site@0.5.5
  - @myst-theme/styles@0.5.5
  - @myst-theme/common@0.5.5
  - @myst-theme/icons@0.5.5

## 0.5.4

### Patch Changes

- 7a4d5a6: Add theme-top for articles with different offset or navigation height
- Updated dependencies [7a4d5a6]
- Updated dependencies [7a4d5a6]
  - @myst-theme/providers@0.5.4
  - @myst-theme/jupyter@0.5.4
  - @myst-theme/site@0.5.4
  - @myst-theme/styles@0.5.4
  - @myst-theme/common@0.5.4
  - @myst-theme/icons@0.5.4

## 0.5.3

### Patch Changes

- Updated dependencies [f03b062]
- Updated dependencies [9def296]
- Updated dependencies [1948a7a]
- Updated dependencies [1948a7a]
- Updated dependencies [56430d7]
- Updated dependencies [2158b57]
- Updated dependencies [88097cf]
  - @myst-theme/site@0.5.3
  - @myst-theme/jupyter@0.5.3
  - @myst-theme/common@0.5.3
  - @myst-theme/providers@0.5.3
  - @myst-theme/styles@0.5.3
  - @myst-theme/icons@0.5.3

## 0.5.2

### Patch Changes

- Updated dependencies [7d2fb88]
- Updated dependencies [723224f]
  - @myst-theme/jupyter@0.5.2
  - @myst-theme/site@0.5.2
  - @myst-theme/providers@0.5.2
  - @myst-theme/styles@0.5.2
  - @myst-theme/common@0.5.2
  - @myst-theme/icons@0.5.2

## 0.5.1

### Patch Changes

- Updated dependencies [4701ce8]
- Updated dependencies [4701ce8]
- Updated dependencies [4701ce8]
- Updated dependencies [4701ce8]
- Updated dependencies [d98221f]
- Updated dependencies [f8ab986]
- Updated dependencies [f8ab986]
  - @myst-theme/site@0.5.1
  - @myst-theme/jupyter@0.5.1
  - @myst-theme/providers@0.5.1
  - @myst-theme/styles@0.5.1
  - @myst-theme/common@0.5.1
  - @myst-theme/icons@0.5.1

## 0.5.0

### Patch Changes

- 0536fa7: Rename styles to allow for additional grid systems:
  - `article-grid-gap` to `grid-gap`
  - `article-subgrid-gap` to `subgrid-gap`

- Updated dependencies [0536fa7]
- Updated dependencies [0536fa7]
- Updated dependencies [0536fa7]
  - @myst-theme/site@0.5.0
  - @myst-theme/styles@0.5.0
  - @myst-theme/providers@0.5.0
  - @myst-theme/jupyter@0.5.0
  - @myst-theme/common@0.5.0
  - @myst-theme/icons@0.5.0

## 0.4.2

### Patch Changes

- 03538542: Upgrade myst packages to 1.1.8
- bbf6a237: Add abstract to book theme through an option in site: showAbstract
- Updated dependencies [ad81cea5]
- Updated dependencies [03538542]
- Updated dependencies [bbf6a237]
- Updated dependencies [28a0445c]
- Updated dependencies [ed137448]
  - @myst-theme/jupyter@0.4.2
  - @myst-theme/providers@0.4.2
  - @myst-theme/common@0.4.2
  - @myst-theme/site@0.4.2
  - @myst-theme/styles@0.4.2
  - @myst-theme/icons@0.4.2

## 0.4.1

### Patch Changes

- 56523c92: Move types to @myst-theme/common
- Updated dependencies [56523c92]
  - @myst-theme/providers@0.4.1
  - @myst-theme/common@0.4.1
  - @myst-theme/site@0.4.1
  - @myst-theme/jupyter@0.4.1
  - @myst-theme/styles@0.4.1
  - @myst-theme/icons@0.4.1

## 0.4.0

### Patch Changes

- 92d9179d: Add site level options for hiding the footerlinks or document outline
- 02158b75: Add banners and change article theme
- d714469a: Updates to myst-common dependencies
- dd2acd3f: Update myst-to-typst demo
- Updated dependencies [0b363794]
- Updated dependencies [8a4106cd]
- Updated dependencies [92d9179d]
- Updated dependencies [f61e188e]
- Updated dependencies [68f67c45]
- Updated dependencies [02158b75]
- Updated dependencies [02158b75]
- Updated dependencies [d714469a]
- Updated dependencies [88aa3183]
  - @myst-theme/jupyter@0.4.0
  - @myst-theme/providers@0.4.0
  - @myst-theme/site@0.4.0
  - @myst-theme/styles@0.4.0
  - @myst-theme/icons@0.4.0

## 0.3.8

### Patch Changes

- Updated dependencies [4f898a5a]
- Updated dependencies [d18c793d]
  - @myst-theme/jupyter@0.3.8
  - @myst-theme/site@0.3.8
  - @myst-theme/providers@0.3.8
  - @myst-theme/styles@0.3.8
  - @myst-theme/icons@0.3.8

## 0.3.7

### Patch Changes

- Updated dependencies [d21b095c]
  - @myst-theme/jupyter@0.3.7
  - @myst-theme/providers@0.3.7
  - @myst-theme/site@0.3.7
  - @myst-theme/styles@0.3.7
  - @myst-theme/icons@0.3.7

## 0.3.6

### Patch Changes

- Updated dependencies [36b86b05]
  - @myst-theme/jupyter@0.3.6
  - @myst-theme/providers@0.3.6
  - @myst-theme/site@0.3.6
  - @myst-theme/styles@0.3.6
  - @myst-theme/icons@0.3.6

## 0.3.5

### Patch Changes

- Updated dependencies
- Updated dependencies
  - @myst-theme/jupyter@0.3.5
  - @myst-theme/providers@0.3.5
  - @myst-theme/site@0.3.5
  - @myst-theme/styles@0.3.5
  - @myst-theme/icons@0.3.5

## 0.3.4

### Patch Changes

- Updated dependencies [b81068ec]
- Updated dependencies [b81068ec]
  - @myst-theme/jupyter@0.3.4
  - @myst-theme/site@0.3.4
  - @myst-theme/providers@0.3.4
  - @myst-theme/styles@0.3.4
  - @myst-theme/icons@0.3.4

## 0.3.3

### Patch Changes

- fe11cb1c: Add logo_dark as a template option
- 162c9eff: Remove console.log
- Updated dependencies [beee0d67]
- Updated dependencies [fe11cb1c]
- Updated dependencies
  - @myst-theme/jupyter@0.3.3
  - @myst-theme/site@0.3.3
  - @myst-theme/providers@0.3.3
  - @myst-theme/styles@0.3.3
  - @myst-theme/icons@0.3.3

## 0.3.2

### Patch Changes

- @myst-theme/providers@0.3.2
- @myst-theme/jupyter@0.3.2
- @myst-theme/site@0.3.2
- @myst-theme/styles@0.3.2
- @myst-theme/icons@0.3.2

## 0.3.1

### Patch Changes

- Updated dependencies [27c412c3]
- Updated dependencies [069b1da0]
  - @myst-theme/jupyter@0.3.1
  - @myst-theme/site@0.3.1
  - @myst-theme/providers@0.3.1
  - @myst-theme/styles@0.3.1
  - @myst-theme/icons@0.3.1

## 0.3.0

### Minor Changes

- 6404d386: Update to myst v1 release (ESM)

### Patch Changes

- 981c3f22: Fix typescript error
- Updated dependencies [2a522516]
- Updated dependencies [981c3f22]
- Updated dependencies [9d52cdb7]
- Updated dependencies [6404d386]
  - @myst-theme/site@0.3.0
  - @myst-theme/styles@0.3.0
  - @myst-theme/providers@0.3.0
  - @myst-theme/jupyter@0.3.0
  - @myst-theme/icons@0.3.0

## 0.1.42

### Patch Changes

- 067280cb: Upgrades to myst parsers and frontmatter
- Updated dependencies [6b937110]
- Updated dependencies [067280cb]
- Updated dependencies [f3cdccd5]
- Updated dependencies [54efc13a]
- Updated dependencies [f9729bd3]
- Updated dependencies [f397bb2d]
  - @myst-theme/site@0.2.10
  - @myst-theme/providers@0.2.10
  - @myst-theme/jupyter@0.2.10
  - @myst-theme/styles@0.2.10

## 0.1.41

### Patch Changes

- 7adbb049: Fix margins on admonitions and site footer
- Updated dependencies [4c9b763a]
- Updated dependencies [7adbb049]
  - @myst-theme/styles@0.2.6
  - @myst-theme/site@0.2.6
  - @myst-theme/providers@0.2.6
  - @myst-theme/jupyter@0.2.6

## 0.1.40

### Patch Changes

- 4232ab31: Move to hover links rather than click links
- Updated dependencies [4232ab31]
  - @myst-theme/jupyter@0.2.5
  - @myst-theme/site@0.2.5
  - @myst-theme/styles@0.2.5
  - @myst-theme/providers@0.2.5

## 0.1.39

### Patch Changes

- Updated dependencies [a61aa03a]
- Updated dependencies [e8802ba1]
- Updated dependencies [e8802ba1]
- Updated dependencies [e8802ba1]
- Updated dependencies [e8802ba1]
- Updated dependencies [e8802ba1]
- Updated dependencies [e8802ba1]
  - @myst-theme/styles@0.2.0
  - @myst-theme/site@0.2.0
  - @myst-theme/providers@0.2.0
  - @myst-theme/jupyter@0.2.0

## 0.1.38

### Patch Changes

- 6da29408: Rearrange deployment of sites
- Updated dependencies [26b0cb87]
- Updated dependencies [8615bb06]
- Updated dependencies [f7571c49]
- Updated dependencies [6da29408]
- Updated dependencies [269a487f]
- Updated dependencies [923cbbf3]
  - @myst-theme/site@0.1.38
  - @myst-theme/providers@0.1.38
  - @myst-theme/jupyter@0.1.38
  - @myst-theme/styles@0.1.38

## 0.0.0

### Patch Changes

- Updated dependencies [f3479f7]
- Updated dependencies [f621a98]
- Updated dependencies [5312cde]
  - @myst-theme/site@0.1.24
  - @myst-theme/styles@0.1.24
  - @myst-theme/providers@0.1.24
  - @myst-theme/jupyter@0.1.24
