# @myst-theme/providers

## 2.2.0

### Patch Changes

- 9837e5a: Update provider usages
- Updated dependencies [f16be6b]
- Updated dependencies [1ed7a7d]
  - @myst-theme/common@2.2.0
  - @myst-theme/search@2.2.0

## 2.1.1

### Patch Changes

- @myst-theme/common@2.1.1
- @myst-theme/search@2.1.1

## 2.1.0

### Minor Changes

- c3e99b4: Bump minimim versions

### Patch Changes

- Updated dependencies [c3e99b4]
  - @myst-theme/common@2.1.0
  - @myst-theme/search@2.1.0

## 2.0.0

### Minor Changes

- ced8bde: Drop support for React 16/17 & upgrade to React Router 8

### Patch Changes

- Updated dependencies [54f4d2c]
- Updated dependencies [ced8bde]
- Updated dependencies [80688e2]
  - @myst-theme/common@2.0.0
  - @myst-theme/search@2.0.0

## 1.4.1

### Patch Changes

- @myst-theme/common@1.4.1
- @myst-theme/search@1.4.1

## 1.4.0

### Patch Changes

- 168e19b: Strip trailing slash from `BASE_URL` before use to avoid double slashes in hrefs.
  This affected the React state of TOC and its expansion.
  With no trailing slash in `BASE_URL`, have `withBaseurl` always re-insert one separating slash between `baseurl` and `url`.

  For static `myst build --html` exports, clicking a TOC header with a page associated does a reload.
  Avoid doing a setOpen before (since animation will play once page reload finishes).

  As an additional optimization, for now disable the TOC's open/close CSS animation entirely for static builds—we already have one flash due to the reload, so the animation feels egregious.

  Fix another source of flashing: the dismissible top banner determined its visible/height state (and dependents like the sidebar's position) in a `useEffect`, which runs after the browser paints. Switched to `useLayoutEffect` so that state is settled before the first paint instead of snapping into place a frame later.

- 9c21b77: By default select the first project
- 623f66d: 📦 Move to React 19 and update `peerDependencies`
  - @myst-theme/common@1.4.0
  - @myst-theme/search@1.4.0

## 1.3.1

### Patch Changes

- @myst-theme/common@1.3.1
- @myst-theme/search@1.3.1

## 1.3.0

### Patch Changes

- df76193: Make cell outputs focusable if they aren't stdin/stderr
  - @myst-theme/common@1.3.0
  - @myst-theme/search@1.3.0

## 1.2.2

### Patch Changes

- @myst-theme/common@1.2.2
- @myst-theme/search@1.2.2

## 1.2.1

### Patch Changes

- 0888410: Make overflowing content focusable
  - @myst-theme/common@1.2.1
  - @myst-theme/search@1.2.1

## 1.2.0

### Patch Changes

- f908854: Fix up the pattern/logic for internal_domains
  - @myst-theme/common@1.2.0
  - @myst-theme/search@1.2.0

## 1.1.4

### Patch Changes

- @myst-theme/common@1.1.4
- @myst-theme/search@1.1.4

## 1.1.3

### Patch Changes

- a8b0c87: Support a domain to treat as internal URLs
- Updated dependencies [be43281]
  - @myst-theme/common@1.1.3
  - @myst-theme/search@1.1.3

## 1.1.2

### Patch Changes

- Updated dependencies [c3c427d]
  - @myst-theme/common@1.1.2
  - @myst-theme/search@1.1.2

## 1.1.1

### Patch Changes

- @myst-theme/common@1.1.1
- @myst-theme/search@1.1.1

## 1.1.0

### Patch Changes

- fd4708d: Export myst-search type dependence of providers
  - @myst-theme/common@1.1.0
  - @myst-theme/search@1.1.0

## 1.0.1

### Patch Changes

- c863568: Fix base URL behavior in top nav
- Updated dependencies [796a556]
  - @myst-theme/common@1.0.1

## 1.0.0

### Patch Changes

- Updated dependencies [16a3bc8]
  - @myst-theme/common@1.0.0

## 0.18.0

### Patch Changes

- 60cca10: Adjust the primary sidebar height and positioning when banner is displayed.

  Also expose the banner state for other components to use.

- Updated dependencies [dee582b]
- Updated dependencies [c6699ff]
  - @myst-theme/common@0.18.0

## 0.17.1

### Patch Changes

- @myst-theme/common@0.17.1

## 0.17.0

### Patch Changes

- 2049d12: Upgrade to mystmd 1.5.1
- Updated dependencies [2049d12]
  - @myst-theme/common@0.17.0

## 0.16.0

### Minor Changes

- 8fba231: Render external URLs in table of contents

### Patch Changes

- Updated dependencies [8fba231]
  - @myst-theme/common@0.16.0

## 0.15.2

### Patch Changes

- @myst-theme/common@0.15.2

## 0.15.1

### Patch Changes

- @myst-theme/common@0.15.1

## 0.15.0

### Patch Changes

- @myst-theme/common@0.15.0

## 0.14.3

### Patch Changes

- @myst-theme/common@0.14.3

## 0.14.2

### Patch Changes

- @myst-theme/common@0.14.2

## 0.14.1

### Patch Changes

- @myst-theme/common@0.14.1

## 0.14.0

### Patch Changes

- 0c5f40a: Move ContentBlocks to MyST
- b0b67b6: Update to myst 1.3.24
- 0c5f40a: Move `ReferencesProvider` to `ArticleProvider`
- Updated dependencies [b0b67b6]
- Updated dependencies [0ae2575]
  - @myst-theme/common@0.14.0

## 0.13.7

### Patch Changes

- 013cfeb: Add `class` to all myst-to-react components
- Updated dependencies [098de07]
  - @myst-theme/common@0.13.7

## 0.13.6

### Patch Changes

- e65d974: Bump all myst and thebe package versions
- Updated dependencies [e65d974]
  - @myst-theme/common@0.13.6

## 0.13.5

### Patch Changes

- @myst-theme/common@0.13.5

## 0.13.4

### Patch Changes

- @myst-theme/common@0.13.4

## 0.13.3

### Patch Changes

- Updated dependencies [653bd6c]
  - @myst-theme/common@0.13.3

## 0.13.2

### Patch Changes

- a2e58e5: Update to mystmd 1.3.13
- Updated dependencies [a2e58e5]
- Updated dependencies [a2e58e5]
  - @myst-theme/common@0.13.2

## 0.13.1

### Patch Changes

- 4d55ef2: Support parts mdast trees in page frontmatter
- 23e9f9a: add useNavigateProvider
- Updated dependencies [4d55ef2]
  - @myst-theme/common@0.13.1

## 0.13.0

### Patch Changes

- @myst-theme/common@0.13.0

## 0.12.0

### Minor Changes

- a76b8f1: Support localStorage for theme persistence

### Patch Changes

- 3ae88e1: Grow TOC on narrow screens
  - @myst-theme/common@0.12.0

## 0.11.0

### Patch Changes

- 844dbe3f: Updates to myst
- ed5a7f66: Allow for specific renderers
- Updated dependencies [844dbe3f]
  - @myst-theme/common@0.11.0

## 0.10.0

### Patch Changes

- Updated dependencies [f0b52512]
  - @myst-theme/common@0.10.0

## 0.9.10

### Patch Changes

- 54097c18: Upgrade to mystmd 1.3.0
- Updated dependencies [54097c18]
  - @myst-theme/common@0.9.10

## 0.9.9

### Patch Changes

- @myst-theme/common@0.9.9

## 0.9.8

### Patch Changes

- @myst-theme/common@0.9.8

## 0.9.7

### Patch Changes

- @myst-theme/common@0.9.7

## 0.9.6

### Patch Changes

- @myst-theme/common@0.9.6

## 0.9.5

### Patch Changes

- 1169041e: Update `myst-*` and `thebe-*` deps
- Updated dependencies [1169041e]
  - @myst-theme/common@0.9.5

## 0.9.4

### Patch Changes

- @myst-theme/common@0.9.4

## 0.9.3

### Patch Changes

- 2cae4c76: Allow for remote, recursive cross-references
- 2224feb9: Upgrade myst
- Updated dependencies [2224feb9]
  - @myst-theme/common@0.9.3

## 0.9.2

### Patch Changes

- @myst-theme/common@0.9.2

## 0.9.1

### Patch Changes

- 7eae252c: Upgrade MyST dependencies
- Updated dependencies [7eae252c]
  - @myst-theme/common@0.9.1

## 0.9.0

### Patch Changes

- 34f2a76b: Update packages
- Updated dependencies [b59ddf0b]
- Updated dependencies [34f2a76b]
  - @myst-theme/common@0.9.0

## 0.8.3

### Patch Changes

- Updated dependencies [5ecc18e6]
  - @myst-theme/common@0.8.3

## 0.8.2

### Patch Changes

- 6f97346e: Update myst dependencies
- Updated dependencies [6f97346e]
  - @myst-theme/common@0.8.2

## 0.8.1

### Patch Changes

- bb0f4b2b: Update myst versions
- Updated dependencies [bb0f4b2b]
- Updated dependencies [bb0f4b2b]
  - @myst-theme/common@0.8.1

## 0.8.0

### Patch Changes

- @myst-theme/common@0.8.0

## 0.7.0

### Patch Changes

- @myst-theme/common@0.7.0

## 0.6.1

### Patch Changes

- @myst-theme/common@0.6.1

## 0.6.0

### Patch Changes

- @myst-theme/common@0.6.0

## 0.5.22

### Patch Changes

- Updated dependencies [89d5489b]
  - @myst-theme/common@0.5.22

## 0.5.21

### Patch Changes

- @myst-theme/common@0.5.21

## 0.5.20

### Patch Changes

- @myst-theme/common@0.5.20

## 0.5.19

### Patch Changes

- @myst-theme/common@0.5.19

## 0.5.18

### Patch Changes

- 8fa48f9: bump `myst-*`
- Updated dependencies [8fa48f9]
  - @myst-theme/common@0.5.18

## 0.5.17

### Patch Changes

- b4eadf0: Updated thebe based compute integration including feature flags for compute related ui components
- b4eadf0: Bumped `myst-*` dependencies
- Updated dependencies [b4eadf0]
  - @myst-theme/common@0.5.17

## 0.5.16

### Patch Changes

- d4631de: Update to remove myst-cli-utils
- Updated dependencies [d4631de]
  - @myst-theme/common@0.5.16

## 0.5.15

### Patch Changes

- 9f44076: Update myst deps
- d21e6f2: Updates to myst and bug fix for myst-demo (clone for html output).
- Updated dependencies [9f44076]
- Updated dependencies [d21e6f2]
  - @myst-theme/common@0.5.15

## 0.5.14

### Patch Changes

- @myst-theme/common@0.5.14

## 0.5.13

### Patch Changes

- b7bcab9: Update myst deps
- Updated dependencies [b7bcab9]
  - @myst-theme/common@0.5.13

## 0.5.12

### Patch Changes

- d997102: Update packages to latest myst versions
- Updated dependencies [d997102]
  - @myst-theme/common@0.5.12

## 0.5.11

### Patch Changes

- Updated dependencies [9f59645]
  - @myst-theme/common@0.5.11

## 0.5.10

### Patch Changes

- @myst-theme/common@0.5.10

## 0.5.9

### Patch Changes

- 7520e66: Make theme optional on ThemeProvider
  - @myst-theme/common@0.5.9

## 0.5.8

### Patch Changes

- 995ed63: Move teo ESM only
  - @myst-theme/common@0.5.8

## 0.5.7

### Patch Changes

- c3c8175: Update myst dependencies
- Updated dependencies [c3c8175]
  - @myst-theme/common@0.5.7

## 0.5.6

### Patch Changes

- e6c1ec89: Added ability to start thebe sessions for notebooks on the correct path such that relative importants and file loading will work. As a result base `myst` packages have also been upgraded, mainly for types so we can consume the new `location` field appropraitely, that holds the path information.
- Updated dependencies [e6c1ec89]
  - @myst-theme/common@0.5.6

## 0.5.5

### Patch Changes

- @myst-theme/common@0.5.5

## 0.5.4

### Patch Changes

- 7a4d5a6: Add theme-top for articles with different offset or navigation height
  - @myst-theme/common@0.5.4

## 0.5.3

### Patch Changes

- 1948a7a: Package updates for myst-frontmatter
- Updated dependencies [1948a7a]
  - @myst-theme/common@0.5.3

## 0.5.2

### Patch Changes

- @myst-theme/common@0.5.2

## 0.5.1

### Patch Changes

- @myst-theme/common@0.5.1

## 0.5.0

### Patch Changes

- 0536fa7: Add grid-system provider
  - @myst-theme/common@0.5.0

## 0.4.2

### Patch Changes

- 03538542: Upgrade myst packages to 1.1.8
- Updated dependencies [03538542]
  - @myst-theme/common@0.4.2

## 0.4.1

### Patch Changes

- 56523c92: Move types to @myst-theme/common
- Updated dependencies [56523c92]
  - @myst-theme/common@0.4.1

## 0.4.0

### Minor Changes

- 8a4106cd: Update to myst renderer as a react component

### Patch Changes

- d714469a: Updates to myst-common dependencies

## 0.3.8

## 0.3.7

## 0.3.6

## 0.3.5

## 0.3.4

## 0.3.3

## 0.3.2

## 0.3.1

## 0.3.0

### Minor Changes

- 6404d386: Update to myst v1 release (ESM)

## 0.2.10

### Patch Changes

- 067280cb: Upgrades to myst parsers and frontmatter
- f3cdccd5: Improve cross references for remote references
- f9729bd3: Remove prefetch from HTML links
- f397bb2d: Move myst dependencies in providers to peer-deps

## 0.2.9

## 0.2.8

## 0.2.7

## 0.2.6

## 0.2.5

## 0.2.4

## 0.2.3

## 0.2.2

## 0.2.1

## 0.2.0

### Patch Changes

- e8802ba1: Add new baseurl provider and remove previous one in article references provider
- e8802ba1: Add NavLink to the providers in Theme
- e8802ba1: Consume dataUrl directly rather than imlpicitly constructing with appened .json

## 0.1.38

### Patch Changes

- 8615bb06: Add title as optional type on Link

## 0.1.37

### Patch Changes

- ae4848dd: Add Thebe to theme

## 0.1.36

## 0.1.35

## 0.1.34

### Patch Changes

- f125d15: Update packages to latest versions. Add JATS support.

## 0.1.33

## 0.1.32

## 0.1.31

## 0.1.30

## 0.1.29

## 0.1.28

## 0.1.27

### Patch Changes

- 6083890: Upgrade myst to v0.1.17

## 0.1.26

## 0.1.25

### Patch Changes

- 28fc827: Update components to new myst-parser

## 0.1.24

## 0.1.23

## 0.1.22

## 0.1.21

### Patch Changes

- 90ffec2: Updates to myst dependencies

## 0.1.20

### Patch Changes

- Updates for repackaging for jupyterlab-myst

## 0.1.19

## 0.0.16

### Patch Changes

- a19e590: Add frontmatter to ReferencesProvider
- 4a8a317: Improve imports and update CI to test typescript compiling

## 0.0.15

### Patch Changes

- Updated dependencies [7f11596]
  - @curvenote/site-common@0.0.15

## 0.0.13

### Patch Changes

- @curvenote/site-common@0.0.13

## 0.0.12

### Patch Changes

- b63638b: Add a xref provider for linking remote content
  - @curvenote/site-common@0.0.12

## 0.0.11

### Patch Changes

- Updated dependencies [4b5a4c9]
  - @curvenote/site-common@0.0.11

## 0.0.10

### Patch Changes

- 58adf87: Added consistent-type-imports eslint rule
- Updated dependencies [58adf87]
  - @curvenote/site-common@0.0.10

## 0.0.9

### Patch Changes

- Updated dependencies [e29e889]
  - @curvenote/site-common@0.0.9

## 0.0.8

### Patch Changes

- Updated dependencies [3d68483]
  - @curvenote/site-common@0.0.8

## 0.0.7

### Patch Changes

- 01f73de: - `include` added as a directive
  - `tab-set` and `tab-item` added as directives
  - @curvenote/site-common@0.0.7

## 0.0.6

### Patch Changes

- @curvenote/site-common@0.0.6

## 0.0.5

### Patch Changes

- 1b23694: Update typescript and @curvenote/blocks
- Updated dependencies [1b23694]
  - @curvenote/site-common@0.0.5

## 0.0.4

### Patch Changes

- @curvenote/site-common@0.0.4

## 0.0.3

### Patch Changes

- Updated dependencies [c02461d]
  - @curvenote/site-common@0.0.3

## 0.0.2

### Patch Changes

- Updated dependencies [45e7cb6]
  - @curvenote/site-common@0.0.2
