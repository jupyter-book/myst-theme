---
'@myst-theme/jupyter': patch
'@myst-theme/book': patch
---

Open the current notebook when clicking "Launch notebook in Jupyter". The button opened JupyterLab at the server root, so readers had to find the page's notebook themselves. It now opens `lab/tree/<path to the notebook>`, the same way the Binder launch link does.
