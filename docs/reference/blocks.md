---
title: Blocks
keywords: [blocks, code, cards]
parts:
  abstract: |
    A reference page demonstrating the various content blocks supported by the MyST theme. This section is the *abstract* which we also demonstrate here. It's defined in project frontmatter.
---

# Blocks

## Code Blocks

### Basic Code Block

```python
def hello_world():
    print("Hello, World!")
    return True
```

```{code-block} python
:caption: This is a caption for my code block!
def hello_world():
    print("Hello, World!")
    return True
```

### Code Block with Line Numbers

```{code-block} python
:linenos:
:emphasize-lines: 2

def calculate_sum(a, b):
    result = a + b
    return result
```

### Wide Code Block

This code block has long lines and should be horizontally scrollable. Keyboard users should be able to tab to it and scroll with arrow keys.

```python
def print_a_really_long_string():
    print("MyST is really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really really neat!")
```

## Blockquotes

> Basic blockquote for quoted text.

> The best way to predict the future is to invent it.
>
> — Alan Kay

## Cards

:::{card} Card Title
Basic card with content.
:::

::::{grid} 2

:::{card} Card 1
First card.
:::

:::{card} Card 2
Second card.
:::

::::

:::{card} Linked card with image
:link: https://mystmd.org

![MyST Logo](../_static/myst-logo-light.svg)

Card content below the image.
:::

## Grids

::::{grid} 3

:::{grid-item}
Column 1
:::

:::{grid-item}
Column 2
:::

:::{grid-item}
Column 3
:::

::::

## Dropdowns

:::{dropdown} Click to Expand
Hidden content inside dropdown.
:::

## Tabs

::::{tab-set}

:::{tab-item} Tab 1
Content for tab 1
:::

:::{tab-item} Tab 2
Content for tab 2
:::

::::

## Math

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

## Mermaid

```{mermaid}
:label: my-mermaid
graph LR
    A[Start] --> B{Decision}
    B -->|Yes| C[Action]
    B -->|No| D[End]
```

A reference to [the labeled diagram above](#my-mermaid) should not cause the
diagram itself to disappear.


## IFrame

```{iframe} https://mystmd.org
:title: This is a test title

Here's an iframe with a title
```

Use `:height:` to set a fixed height in place of the default aspect ratio.

```{iframe} https://mystmd.org
:height: 800px

Here's an iframe with `:height: 800px`
```


## Topics

```{topic} Special Topic
This is a topic block. It's used to highlight special content or create a visually distinct section.
```

Regular content continues after the topic block.

````{topic} Another Topic
Topics can contain rich content:

- Lists
- **Bold text**
- `Code snippets`

```python
print("Code blocks too!")
```
````

## Containers

You can add classes to a div using inline syntax:

:::{div .border-l-4 .shadow}
This is a div with an inline class.
:::

Or using the `:class:` option:

:::{div}
:class: border-l-4 shadow

This is a div with a class specified via option.
:::

## Table of Contents

The `{toc}` directive generates a table of contents from headings that follow it on the page. The `:depth:` option controls how many heading levels to include.

With `:depth: 1`, only top-level headings are shown:

```{toc}
:depth: 1
```

With `:depth: 2`, subheadings are also included:

```{toc}
:depth: 2
```

With `:context: section`, only the section is included:

```{toc}
:context: section
```

## Glossary

```{glossary}
Term One
: Definition of the first term in the glossary.

Term Two
: Definition of the second term with more detail.

Term Three
: Another term with its definition.
```

## MyST Demo

```{myst}
This is just to show off the UI of the myst demo directive!
```
