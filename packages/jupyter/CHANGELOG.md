# @myst-theme/jupyter

## 2.2.0

### Patch Changes

- 9837e5a: Update provider usages
- Updated dependencies [f16be6b]
- Updated dependencies [44cadfb]
- Updated dependencies [1ed7a7d]
- Updated dependencies [9837e5a]
- Updated dependencies [f8202cc]
  - @myst-theme/common@2.2.0
  - myst-to-react@2.2.0
  - @myst-theme/providers@2.2.0

## 2.1.1

### Patch Changes

- @myst-theme/providers@2.1.1
- @myst-theme/common@2.1.1
- myst-to-react@2.1.1

## 2.1.0

### Minor Changes

- c3e99b4: Bump minimim versions

### Patch Changes

- Updated dependencies [c3e99b4]
  - myst-to-react@2.1.0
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
  - myst-to-react@2.0.0
  - @myst-theme/providers@2.0.0

## 1.4.1

### Patch Changes

- @myst-theme/providers@1.4.1
- @myst-theme/common@1.4.1
- myst-to-react@1.4.1

## 1.4.0

### Patch Changes

- 87f3ee3: Expose accent, neutral, and semantic colors as CSS custom properties for theme customization
- 623f66d: 📦 Move to React 19 and update `peerDependencies`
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
  - @myst-theme/common@1.4.0

## 1.3.1

### Patch Changes

- Updated dependencies [aac7f50]
- Updated dependencies [4095409]
  - myst-to-react@1.3.1
  - @myst-theme/providers@1.3.1

## 1.3.0

### Patch Changes

- df76193: Make cell outputs focusable if they aren't stdin/stderr
- 1cc84ae: Add not-prose to active thebe case
- Updated dependencies [df76193]
- Updated dependencies [b82356d]
  - @myst-theme/providers@1.3.0
  - myst-to-react@1.3.0

## 1.2.2

### Patch Changes

- Updated dependencies [ad30791]
  - myst-to-react@1.2.2
  - @myst-theme/providers@1.2.2

## 1.2.1

### Patch Changes

- c7164c8: Add restricted ANSI palette by default
- 0888410: Make overflowing content focusable
- Updated dependencies [0888410]
  - myst-to-react@1.2.1
  - @myst-theme/providers@1.2.1

## 1.2.0

### Patch Changes

- Updated dependencies [9ecc788]
- Updated dependencies [f908854]
- Updated dependencies [f8ef1ef]
  - myst-to-react@1.2.0
  - @myst-theme/providers@1.2.0

## 1.1.4

### Patch Changes

- @myst-theme/providers@1.1.4
- myst-to-react@1.1.4

## 1.1.3

### Patch Changes

- Updated dependencies [a8b0c87]
- Updated dependencies [a96413c]
  - myst-to-react@1.1.3
  - @myst-theme/providers@1.1.3

## 1.1.2

### Patch Changes

- Updated dependencies [7d92ceb]
  - myst-to-react@1.1.2
  - @myst-theme/providers@1.1.2

## 1.1.1

### Patch Changes

- Updated dependencies [ae018ba]
  - myst-to-react@1.1.1
  - @myst-theme/providers@1.1.1

## 1.1.0

### Patch Changes

- 20e0e66: Fix ID of code cells
- Updated dependencies [fd4708d]
- Updated dependencies [75475f8]
- Updated dependencies [c519f9b]
- Updated dependencies [9bfb08e]
  - @myst-theme/providers@1.1.0
  - myst-to-react@1.1.0

## 1.0.1

### Patch Changes

- 92adc7d: Added validation and fallback rendering in the `output` node and softened handling of missing `OutputContext`; both changes avoid pageload errors on unexpected AST content for outputs
- 796a556: Re-exporting the MyST AST version
- Updated dependencies [c863568]
- Updated dependencies [92adc7d]
- Updated dependencies [796a556]
- Updated dependencies [92adc7d]
- Updated dependencies [c3c9e19]
  - @myst-theme/providers@1.0.1
  - myst-to-react@1.0.1

## 1.0.0

### Major Changes

- 16a3bc8: Updates the theme to accept a new AST structure for notebook output. These changes are not backwards compatible, and after this change, only the new AST structure is supported. Meaning, content upgrades are required to use the new themes. See https://github.com/jupyter-book/mystmd/pull/1903 for related AST changes.

### Patch Changes

- Updated dependencies [bd19488]
  - myst-to-react@1.0.0
  - @myst-theme/providers@1.0.0

## 0.18.0

### Minor Changes

- dee582b: Add human-readable CSS classes to myst components

### Patch Changes

- ef1b152: Fix execution button positioning
- Updated dependencies [60cca10]
- Updated dependencies [49fc460]
  - @myst-theme/providers@0.18.0
  - myst-to-react@0.18.0

## 0.17.1

### Patch Changes

- @myst-theme/providers@0.17.1
- myst-to-react@0.17.1

## 0.17.0

### Patch Changes

- 2049d12: Upgrade to mystmd 1.5.1
- eb484d9: Fix missing IDs for notebook blocks
- Updated dependencies [e345bfc]
- Updated dependencies [5310f76]
- Updated dependencies [2049d12]
  - myst-to-react@0.17.0
  - @myst-theme/providers@0.17.0

## 0.16.0

### Patch Changes

- 208c87e: Fix primary sidebar & header not showing navigation buttons correctly when ToC is hidden
- 05945ec: Fix jupyter cell buttons layout issues, myst-theme #593 and mystmd #2066, #2068
- e2fa549: Upgrade to scienceicons 0.0.13
- Updated dependencies [8fba231]
- Updated dependencies [208c87e]
- Updated dependencies [05945ec]
- Updated dependencies [e2fa549]
  - @myst-theme/providers@0.16.0
  - myst-to-react@0.16.0

## 0.15.2

### Patch Changes

- @myst-theme/providers@0.15.2
- myst-to-react@0.15.2

## 0.15.1

### Patch Changes

- @myst-theme/providers@0.15.1
- myst-to-react@0.15.1

## 0.15.0

### Patch Changes

- @myst-theme/providers@0.15.0
- myst-to-react@0.15.0

## 0.14.3

### Patch Changes

- Updated dependencies [2bd3881]
- Updated dependencies [2bd3881]
  - myst-to-react@0.14.3
  - @myst-theme/providers@0.14.3

## 0.14.2

### Patch Changes

- 5af4e8d: Fix minified mimebundle fetching for the case of multiple minified bundles in a single output
- c742ca6: [chore]: remove stray `console.log`
- Updated dependencies [a46ef25]
  - myst-to-react@0.14.2
  - @myst-theme/providers@0.14.2

## 0.14.1

### Patch Changes

- 6cd2bbe: Simplify blocks
- Updated dependencies [6cd2bbe]
  - myst-to-react@0.14.1
  - @myst-theme/providers@0.14.1

## 0.14.0

### Patch Changes

- b0b67b6: Update to myst 1.3.24
- Updated dependencies [0c5f40a]
- Updated dependencies [b0b67b6]
- Updated dependencies [0c5f40a]
  - myst-to-react@0.14.0
  - @myst-theme/providers@0.14.0

## 0.13.7

### Patch Changes

- Updated dependencies [013cfeb]
  - myst-to-react@0.13.7
  - @myst-theme/providers@0.13.7

## 0.13.6

### Patch Changes

- e65d974: Bump all myst and thebe package versions
- Updated dependencies [a4350b4]
- Updated dependencies [c2db8fb]
- Updated dependencies [e65d974]
  - myst-to-react@0.13.6
  - @myst-theme/providers@0.13.6

## 0.13.5

### Patch Changes

- ceb8196: Fix path of non-ipynb files in thebe
- 7dedad3: Hide content when tags are activated
- Updated dependencies [fb1d1bd]
- Updated dependencies [7dedad3]
- Updated dependencies [fdccb23]
  - myst-to-react@0.13.5
  - @myst-theme/providers@0.13.5

## 0.13.4

### Patch Changes

- @myst-theme/providers@0.13.4
- myst-to-react@0.13.4

## 0.13.3

### Patch Changes

- @myst-theme/providers@0.13.3
- myst-to-react@0.13.3

## 0.13.2

### Patch Changes

- a2e58e5: Update to mystmd 1.3.13
- Updated dependencies [a2e58e5]
  - myst-to-react@0.13.2
  - @myst-theme/providers@0.13.2

## 0.13.1

### Patch Changes

- Updated dependencies [4d55ef2]
- Updated dependencies [23e9f9a]
- Updated dependencies [348bf3b]
- Updated dependencies [50c6258]
  - myst-to-react@0.13.1
  - @myst-theme/providers@0.13.1

## 0.13.0

### Patch Changes

- @myst-theme/providers@0.13.0
- myst-to-react@0.13.0

## 0.12.0

### Patch Changes

- 58d8756: Bumping `thebe-*` dependencies
- Updated dependencies [3ae88e1]
- Updated dependencies [a76b8f1]
- Updated dependencies [58d8756]
  - @myst-theme/providers@0.12.0
  - myst-to-react@0.12.0

## 0.11.0

### Patch Changes

- 844dbe3f: Updates to myst
- ed5a7f66: Allow for specific renderers
- Updated dependencies [844dbe3f]
- Updated dependencies [ed5a7f66]
  - myst-to-react@0.11.0
  - @myst-theme/providers@0.11.0

## 0.10.0

### Patch Changes

- 6039d806: 📌 Pin `thebe` dependecies to `0.4.7`
- Updated dependencies [7d8819d8]
- Updated dependencies [8e5320bb]
  - myst-to-react@0.10.0
  - @myst-theme/providers@0.10.0

## 0.9.10

### Patch Changes

- 54097c18: Upgrade to mystmd 1.3.0
- Updated dependencies [54097c18]
  - myst-to-react@0.9.10
  - @myst-theme/providers@0.9.10

## 0.9.9

### Patch Changes

- @myst-theme/providers@0.9.9
- myst-to-react@0.9.9

## 0.9.8

### Patch Changes

- Updated dependencies [37751810]
  - myst-to-react@0.9.8
  - @myst-theme/providers@0.9.8

## 0.9.7

### Patch Changes

- @myst-theme/providers@0.9.7
- myst-to-react@0.9.7

## 0.9.6

### Patch Changes

- Updated dependencies [e96a3810]
  - myst-to-react@0.9.6
  - @myst-theme/providers@0.9.6

## 0.9.5

### Patch Changes

- 1169041e: Update `myst-*` and `thebe-*` deps
- Updated dependencies [1169041e]
- Updated dependencies [e3ab7cd3]
- Updated dependencies [0f053224]
  - myst-to-react@0.9.5
  - @myst-theme/providers@0.9.5

## 0.9.4

### Patch Changes

- Updated dependencies [c5b3ebec]
  - myst-to-react@0.9.4
  - @myst-theme/providers@0.9.4

## 0.9.3

### Patch Changes

- 21f72bd5: Disable jupyter computation on nodes if remoteBaseUrl is present
- 2224feb9: Upgrade myst
- Updated dependencies [2cae4c76]
- Updated dependencies [2224feb9]
- Updated dependencies [d1d2b7f1]
- Updated dependencies [2cae4c76]
  - myst-to-react@0.9.3
  - @myst-theme/providers@0.9.3

## 0.9.2

### Patch Changes

- @myst-theme/providers@0.9.2
- myst-to-react@0.9.2

## 0.9.1

### Patch Changes

- 7eae252c: Upgrade MyST dependencies
- Updated dependencies [fbfb682b]
- Updated dependencies [7eae252c]
- Updated dependencies [7eae252c]
  - myst-to-react@0.9.1
  - @myst-theme/providers@0.9.1

## 0.9.0

### Patch Changes

- 34f2a76b: Update packages
- Updated dependencies [34f2a76b]
- Updated dependencies [9810bf7c]
  - myst-to-react@0.9.0
  - @myst-theme/providers@0.9.0

## 0.8.3

### Patch Changes

- Updated dependencies [762fa839]
  - myst-to-react@0.8.3
  - @myst-theme/providers@0.8.3

## 0.8.2

### Patch Changes

- 6f97346e: Update myst dependencies
- Updated dependencies [d824eed8]
- Updated dependencies [6f97346e]
  - myst-to-react@0.8.2
  - @myst-theme/providers@0.8.2

## 0.8.1

### Patch Changes

- bb0f4b2b: Update myst versions
- Updated dependencies [bb0f4b2b]
  - myst-to-react@0.8.1
  - @myst-theme/providers@0.8.1

## 0.8.0

### Patch Changes

- a94ea93f: Fix typo in thebe tooltip
- Updated dependencies [6d116bda]
  - myst-to-react@0.8.0
  - @myst-theme/providers@0.8.0

## 0.7.0

### Patch Changes

- 1c0444b0: Update to latest `thebe-*` packages, fixes jupyter-lite issues
- Updated dependencies [5dea885b]
  - myst-to-react@0.7.0
  - @myst-theme/providers@0.7.0

## 0.6.1

### Patch Changes

- 947ddf37: Fix for [322](https://github.com/jupyter-book/myst-theme/issues/322) waiting for plotly during notebook build
  - @myst-theme/providers@0.6.1
  - myst-to-react@0.6.1

## 0.6.0

### Patch Changes

- Updated dependencies [ffdae29e]
  - myst-to-react@0.6.0
  - @myst-theme/providers@0.6.0

## 0.5.22

### Patch Changes

- Updated dependencies [21d6dce0]
- Updated dependencies [227326af]
- Updated dependencies [993f4c3e]
- Updated dependencies [b7cbb592]
  - myst-to-react@0.5.22
  - @myst-theme/providers@0.5.22

## 0.5.21

### Patch Changes

- 92e1ea94: Upgrade to latest thebe, incorporating bug fixes and changes to saved session caching behaviour
- ea3bb2c8: Rewording ui elements by changing Binder to Jupyter
  - @myst-theme/providers@0.5.21
  - myst-to-react@0.5.21

## 0.5.20

### Patch Changes

- 6a820ae: Bump `thebe-*` packages, improves saved session keys for binder connections
  - @myst-theme/providers@0.5.20
  - myst-to-react@0.5.20

## 0.5.19

### Patch Changes

- @myst-theme/providers@0.5.19
- myst-to-react@0.5.19

## 0.5.18

### Patch Changes

- 8fa48f9: bump `myst-*`
- Updated dependencies [8fa48f9]
- Updated dependencies [b6601f7]
- Updated dependencies [b6601f7]
  - myst-to-react@0.5.18
  - @myst-theme/providers@0.5.18

## 0.5.17

### Patch Changes

- b4eadf0: Updated thebe based compute integration including feature flags for compute related ui components
- e5fc635: Fix busy state on notebook compute toolbar buttons
- b4eadf0: Updated provider layout to ensure multi-project site support
- b4eadf0: Bumped `myst-*` dependencies
- e5fc635: Update to latest thebe which includes fixes to jupyterlite and use of the juptyerlab 4.0 components
- e5fc635: Always allow `thebe` options to be overridden, even when no key defined in frontmatter.
- f52f47c: - Split up ConfiguredThebeServer provider moving ComputeOptions out allowing it to be higher up in the render tree.
  - `thebe-lite` bundle is now loaded when lite is enabled in frontmatter.
  - Added feature flags to enable different ui compute features.
  - fixed busy state on notebook error.
- Updated dependencies [b4eadf0]
- Updated dependencies [b4eadf0]
  - @myst-theme/providers@0.5.17
  - myst-to-react@0.5.17

## 0.5.16

### Patch Changes

- d4631de: Update to remove myst-cli-utils
- Updated dependencies [d4631de]
  - myst-to-react@0.5.16
  - @myst-theme/providers@0.5.16

## 0.5.15

### Patch Changes

- 9f44076: Update myst deps
- d21e6f2: Updates to myst and bug fix for myst-demo (clone for html output).
- acc8441: Improve handling for subfigures
- Updated dependencies [9f44076]
- Updated dependencies [d21e6f2]
- Updated dependencies [acc8441]
  - myst-to-react@0.5.15
  - @myst-theme/providers@0.5.15

## 0.5.14

### Patch Changes

- 8aa0be8: Hide Jupyter output when visibility is hidden
- de50fde: Allow executable code/output to be inside a figure
- Updated dependencies [4d0448b]
- Updated dependencies [92effe9]
  - myst-to-react@0.5.14
  - @myst-theme/providers@0.5.14

## 0.5.13

### Patch Changes

- b7bcab9: Update myst deps
- Updated dependencies [b7bcab9]
  - myst-to-react@0.5.13
  - @myst-theme/providers@0.5.13

## 0.5.12

### Patch Changes

- d997102: Update packages to latest myst versions
- Updated dependencies [d997102]
  - myst-to-react@0.5.12
  - @myst-theme/providers@0.5.12

## 0.5.11

### Patch Changes

- efceca7: correctly select figures with outputs and get figure node
- Updated dependencies [bdfc143]
- Updated dependencies [6db9952]
- Updated dependencies [d812cf3]
- Updated dependencies [c4f154d]
  - myst-to-react@0.5.11
  - @myst-theme/providers@0.5.11

## 0.5.10

### Patch Changes

- ab46e84: Separate out launch binder logic into a reusable hook
  - @myst-theme/providers@0.5.10
  - myst-to-react@0.5.10

## 0.5.9

### Patch Changes

- Updated dependencies [7520e66]
- Updated dependencies [bc17e8f]
- Updated dependencies [b86d16b]
- Updated dependencies [d31527b]
  - @myst-theme/providers@0.5.9
  - myst-to-react@0.5.9

## 0.5.8

### Patch Changes

- 995ed63: Move teo ESM only
- Updated dependencies [995ed63]
  - myst-to-react@0.5.8
  - @myst-theme/providers@0.5.8

## 0.5.7

### Patch Changes

- c3c8175: Update myst dependencies
- Updated dependencies [1d29272]
- Updated dependencies [42314ec]
- Updated dependencies [c3c8175]
- Updated dependencies [bf66da0]
  - myst-to-react@0.5.7
  - @myst-theme/providers@0.5.7

## 0.5.6

### Patch Changes

- e6c1ec89: Added ability to start thebe sessions for notebooks on the correct path such that relative importants and file loading will work. As a result base `myst` packages have also been upgraded, mainly for types so we can consume the new `location` field appropraitely, that holds the path information.
- Updated dependencies [e6c1ec89]
  - myst-to-react@0.5.6
  - @myst-theme/providers@0.5.6

## 0.5.5

### Patch Changes

- @myst-theme/providers@0.5.5
- myst-to-react@0.5.5

## 0.5.4

### Patch Changes

- 7a4d5a6: Add theme-top for articles with different offset or navigation height
- Updated dependencies [7a4d5a6]
  - @myst-theme/providers@0.5.4
  - myst-to-react@0.5.4

## 0.5.3

### Patch Changes

- 1948a7a: Move to GenericParent instead of Root
- 1948a7a: Package updates for myst-frontmatter
- 88097cf: Update icon sizes to be explicit rather than class names
- Updated dependencies [1948a7a]
- Updated dependencies [88097cf]
  - @myst-theme/providers@0.5.3
  - myst-to-react@0.5.3

## 0.5.2

### Patch Changes

- 7d2fb88: Updated `thebe` packages to `0.3.2`
  - @myst-theme/providers@0.5.2
  - myst-to-react@0.5.2

## 0.5.1

### Patch Changes

- f8ab986: Fix embed node to render all children.
- f8ab986: Guard output if null or undefined
  - @myst-theme/providers@0.5.1
  - myst-to-react@0.5.1

## 0.5.0

### Patch Changes

- Updated dependencies [0536fa7]
  - @myst-theme/providers@0.5.0
  - myst-to-react@0.5.0

## 0.4.2

### Patch Changes

- ad81cea5: Add space under jupyter outputs
- 03538542: Upgrade myst packages to 1.1.8
- Updated dependencies [03538542]
  - myst-to-react@0.4.2
  - @myst-theme/providers@0.4.2

## 0.4.1

### Patch Changes

- Updated dependencies [56523c92]
  - @myst-theme/providers@0.4.1
  - myst-to-react@0.4.1

## 0.4.0

### Minor Changes

- 8a4106cd: Update to myst renderer as a react component

### Patch Changes

- 0b363794: Placeholders are now displayed in figures that embed notebook cells with empty outputs
- 92d9179d: Add site level options for hiding the footerlinks or document outline
- f61e188e: Add placeholders to packages
- 68f67c45: Changes overflow behaviour allowing horizontal scroll on outputs
- 02158b75: Change to ThebeMarkdownCell
- d714469a: Updates to myst-common dependencies
- 88aa3183: Add Jupyter error tray for notebook execution errors
- Updated dependencies [b2010904]
- Updated dependencies [8a4106cd]
- Updated dependencies [476a7153]
- Updated dependencies [d714469a]
  - myst-to-react@0.4.0
  - @myst-theme/providers@0.4.0

## 0.3.8

### Patch Changes

- 4f898a5a: Hide compute controls and figure decoration when thebe is not enabled but still show minimal links to source notebooks.
- d18c793d: Fix busy state in thebe
  - @myst-theme/providers@0.3.8
  - myst-to-react@0.3.8

## 0.3.7

### Patch Changes

- d21b095c: Defensive changes to avoid runtime issues with deployed content with older mdast. Specifically this guards against not being able to look up notebook scopes in the execution provided because of undefined slugs.
  - @myst-theme/providers@0.3.7
  - myst-to-react@0.3.7

## 0.3.6

### Patch Changes

- 36b86b05: Add base url to notebook source links
  - @myst-theme/providers@0.3.6
  - myst-to-react@0.3.6

## 0.3.5

### Patch Changes

- Restore widgets on navigate
- Move controls to the embed node to show the notebook source.
  - @myst-theme/providers@0.3.5
  - myst-to-react@0.3.5

## 0.3.4

### Patch Changes

- b81068ec: Updates for Jupyter
- Updated dependencies [b81068ec]
  - myst-to-react@0.3.4
  - @myst-theme/providers@0.3.4

## 0.3.3

### Patch Changes

- beee0d67: Patch myst-block bug
- Add a status indicator for binder/jupyterlite
  - @myst-theme/providers@0.3.3

## 0.3.2

### Patch Changes

- @myst-theme/providers@0.3.2

## 0.3.1

### Patch Changes

- 27c412c3: upgraded to thebe 0.2.2
- 069b1da0: Improvements to thebe for initial rendering
  - @myst-theme/providers@0.3.1

## 0.3.0

### Minor Changes

- 6404d386: Update to myst v1 release (ESM)

### Patch Changes

- Updated dependencies [6404d386]
  - @myst-theme/providers@0.3.0

## 0.2.10

### Patch Changes

- 067280cb: Upgrades to myst parsers and frontmatter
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

- @myst-theme/providers@0.2.8

## 0.2.7

### Patch Changes

- 941b59cd: Avoid hooks inside of node-renderers
  - @myst-theme/providers@0.2.7

## 0.2.6

### Patch Changes

- @myst-theme/providers@0.2.6

## 0.2.5

### Patch Changes

- 4232ab31: Move to hover links rather than click links
  - @myst-theme/providers@0.2.5

## 0.2.4

### Patch Changes

- @myst-theme/providers@0.2.4

## 0.2.3

### Patch Changes

- @myst-theme/providers@0.2.3

## 0.2.2

### Patch Changes

- @myst-theme/providers@0.2.2

## 0.2.1

### Patch Changes

- @myst-theme/providers@0.2.1

## 0.2.0

### Patch Changes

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

- ae4848dd: Add Thebe to theme
- Updated dependencies [ae4848dd]
  - @myst-theme/providers@0.1.37

## 0.1.36

### Patch Changes

- 4ad8313a: Improve the rendering of code outputs in jupyter
  - @myst-theme/providers@0.1.36

## 0.1.35

### Patch Changes

- @myst-theme/providers@0.1.35

## 0.1.34

### Patch Changes

- f125d15: Update packages to latest versions. Add JATS support.
- f125d15: Remove console.log
- Updated dependencies [f125d15]
  - @myst-theme/providers@0.1.34

## 0.1.33

### Patch Changes

- @myst-theme/providers@0.1.33

## 0.1.32

### Patch Changes

- @myst-theme/providers@0.1.32

## 0.1.31

### Patch Changes

- @myst-theme/providers@0.1.31

## 0.1.30

### Patch Changes

- f03ceba: Fixes logic that identified outputs as all safe when unsafe outputs were mixed with safe in the same output array. [issue 34](https://github.com/jupyter-book/myst-theme/issues/34)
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

- 6083890: Upgrade myst to v0.1.17
- Updated dependencies [6083890]
  - @myst-theme/providers@0.1.27

## 0.1.26

### Patch Changes

- @myst-theme/providers@0.1.26

## 0.1.25

### Patch Changes

- 28fc827: Update components to new myst-parser
- Updated dependencies [28fc827]
  - @myst-theme/providers@0.1.25

## 0.1.24

### Patch Changes

- @myst-theme/providers@0.1.24

## 0.1.23

### Patch Changes

- @myst-theme/providers@0.1.23

## 0.1.22

### Patch Changes

- b314737: Introduce thebe-core!
  - @myst-theme/providers@0.1.22

## 0.0.3

### Patch Changes

- 90ffec2: Updates to myst dependencies
- Updated dependencies [90ffec2]
  - @myst-theme/providers@0.1.21

## 0.0.2

### Patch Changes

- 5ccf410: Update @curvenote/connect to 0.0.7
- 5ccf410: Move to nbtx, remove @curvenote/blocks

## 0.0.1

### Patch Changes

- Updates for repackaging for jupyterlab-myst
- Updated dependencies
  - @myst-theme/providers@0.1.20
