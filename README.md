# Grill Hof

Responsive website for Grill Hof, a grill and pizza takeaway in Bad Königshofen.
The site is built with plain HTML, CSS, and JavaScript and has no build step or
external runtime dependencies.

## Run locally

Open `index.html` in a browser, or start a local static server from the project
root:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Publish with GitHub Pages

1. Push the project files to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the branch and `/ (root)` folder, then save.

All site assets use relative paths, so the project works from a GitHub Pages
project URL without a framework or build configuration.

## Project structure

- `index.html` — page content, metadata, and restaurant structured data
- `css/style.css` — layout, colors, typography, and responsive styles
- `js/main.js` — mobile navigation and menu-category interactions
- `img/` — logo and food photography
- `fonts/` — Zilla Slab web fonts and license

Before publishing, add the business's legally required legal notice and privacy
information. Those details were not present in the supplied project and have
not been invented.
