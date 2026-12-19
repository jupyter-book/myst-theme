# @myst-theme/styles

## 2.2.0

### Minor Changes

- 833f729: Improve launch button UI

## 2.1.1

## 2.1.0

## 2.0.0

### Patch Changes

- 93f6065: Make links in the navbar look like UI not text links

## 1.4.1

## 1.4.0

### Minor Changes

- 87f3ee3: Expose accent, neutral, and semantic colors as CSS custom properties for theme customization

### Patch Changes

- babfb2f: Remove `orange`/`purple`/`gray` CSS color tokens.
  Use `theorem`/`example`/`proof` color schemes instead.
  Add a dedicated `--myst-color-error` group for UI error states (distinct from the content-level `danger` admonition).
  Fix some bugs and Tailwind color class usage remaining from the CSS custom properties refactor.

## 1.3.1

### Patch Changes

- e9aee3a: Fix vertical height for stacked buttons

## 1.3.0

### Patch Changes

- 3aaa57d: Add full-color support to the ANSI renderers

## 1.2.2

## 1.2.1

### Patch Changes

- c7164c8: Add restricted ANSI palette by default

## 1.2.0

### Minor Changes

- 9ecc788: Add grid-item renderer

## 1.1.4

## 1.1.3

## 1.1.2

## 1.1.1

## 1.1.0

### Patch Changes

- 9d1a6d3: Fix inline image styling that was incorrectly applied to images in figures and tables
- cbe05f1: Make table cells match table headers
- c519f9b: Standardize link styles

## 1.0.1

## 1.0.0

### Patch Changes

- bd19488: Fix inline images and centered figure captions

## 0.18.0

## 0.17.1

## 0.17.0

## 0.16.0

### Patch Changes

- 208c87e: Fix primary sidebar & header not showing navigation buttons correctly when ToC is hidden
- 05945ec: Fix jupyter cell buttons layout issues, myst-theme #593 and mystmd #2066, #2068

## 0.15.2

## 0.15.1

## 0.15.0

### Patch Changes

- b356191: Fix justified landing-page block layout

## 0.14.3

## 0.14.2

## 0.14.1

## 0.14.0

### Patch Changes

- 9be227d: Do not underline button text

## 0.13.7

## 0.13.6

### Patch Changes

- c2db8fb: Render links with `button` class as buttons

## 0.13.5

## 0.13.4

## 0.13.3

## 0.13.2

## 0.13.1

### Patch Changes

- 348bf3b: Add styling for code-blocks

## 0.13.0

## 0.12.0

## 0.11.0

## 0.10.0

### Patch Changes

- d4e240a6: Add support for styling sphinx

## 0.9.10

## 0.9.9

### Patch Changes

- 929f161b: Revert recent `col-margin` change to fix [442](https://github.com/jupyter-book/myst-theme/issues/422)

## 0.9.8

### Patch Changes

- ba28db7e: This fixes an asymmetric `col-*` class, improves main column width heirarchy and makes more space for `col-body` on the `lg` breakpoint

## 0.9.7

### Patch Changes

- 583a185c: A new, centered article grid

## 0.9.6

### Patch Changes

- 1b763c36: Fix style over-rides

## 0.9.5

### Patch Changes

- e3ab7cd3: Add footnotes to bottom of page in addition to hover
- cf97680e: Add H5 and H6 styles

## 0.9.4

## 0.9.3

## 0.9.2

### Patch Changes

- f4f41458: Updates to contrast and aria-labels

## 0.9.1

### Patch Changes

- fbfb682b: Support numbered references

## 0.9.0

## 0.8.3

## 0.8.2

## 0.8.1

## 0.8.0

## 0.7.0

### Minor Changes

- 5dea885b: Add support for pull-quotes, fix figure classes

## 0.6.1

## 0.6.0

## 0.5.22

## 0.5.21

## 0.5.20

## 0.5.19

## 0.5.18

## 0.5.17

## 0.5.16

## 0.5.15

### Patch Changes

- acc8441: Improve handling for subfigures

## 0.5.14

## 0.5.13

## 0.5.12

## 0.5.11

## 0.5.10

## 0.5.9

### Patch Changes

- bc17e8f: Change the hover-document css to get around downstream error

## 0.5.8

## 0.5.7

### Patch Changes

- bf66da0: Allow citations to be elements other than `cite` (e.g. a Figure 1 reference is a span element.)

## 0.5.6

## 0.5.5

## 0.5.4

## 0.5.3

## 0.5.2

## 0.5.1

## 0.5.0

### Minor Changes

- 0536fa7: Rename styles to allow for additional grid systems:
  - `article-grid-gap` to `grid-gap`
  - `article-subgrid-gap` to `subgrid-gap`

## 0.4.2

## 0.4.1

## 0.4.0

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

### Patch Changes

- 9d52cdb7: Fix table margin for datatables

## 0.2.10

## 0.2.9

### Patch Changes

- 58ef28ff: Update spacing for footer and sub-article grids

## 0.2.8

## 0.2.7

### Patch Changes

- 3d1daa78: Improve dropdown animation for margin-collapsed paragraphs

## 0.2.6

### Patch Changes

- 4c9b763a: Updates to styles for hover documents

## 0.2.5

### Patch Changes

- 4232ab31: Move to hover links rather than click links

## 0.2.4

## 0.2.3

## 0.2.2

## 0.2.1

### Patch Changes

- 2ffaab08: Added a 'framed' style for blocks

## 0.2.0

### Patch Changes

- a61aa03a: Improve margins on children and balancing of callouts and equations.

## 0.1.38

## 0.1.37

## 0.1.36

### Patch Changes

- 1a153e21: Include icons in the style exports
- 7df5b23d: Add pandas dataframe styles to default jupyter outputs

## 0.1.35

## 0.1.34

## 0.1.33

## 0.1.32

### Patch Changes

- cc5a023: Add tasklists and update packages

## 0.1.31

## 0.1.30

## 0.1.29

### Patch Changes

- 15da35f: Align article grids to content start (top of page) instead of stretching

## 0.1.28

## 0.1.27

### Patch Changes

- 4305aba: Add inline-image styles
- 07ab923: Include the jupyter css

## 0.1.26

## 0.1.25

## 0.1.24

### Patch Changes

- f621a98: Allow styles to be imported
