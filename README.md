<p align="center"><img src="https://raw.githubusercontent.com/nebruma/.github/main/assets/logo.svg" width="96" alt="Nebruma logo" /></p>

# Nebruma for Prism.js

A dark, vibrant space colour scheme for [Prism.js](https://prismjs.com), with a light flavour and an automatic stylesheet that follows `prefers-color-scheme` or a `data-nebruma` attribute.

| Flavour | File | Appearance |
| --- | --- | --- |
| Nebruma (auto) | `themes/nebruma.css` | follows `prefers-color-scheme` (dark default) |
| Nebruma Dark | `themes/nebruma-dark.css` | dark |
| Nebruma Light | `themes/nebruma-light.css` | light |

## Install

Install the package with npm and import the adaptive stylesheet in your bundler.

```sh
npm install @nebruma/prism
```

```js
import "@nebruma/prism";
```

For a fixed theme, use `@nebruma/prism/dark` or `@nebruma/prism/light` instead.

For plain HTML, copy the `themes/` directory and link the stylesheet in your document head.

```html
<!-- Automatic dark/light -->
<link rel="stylesheet" href="themes/nebruma.css" />
```

When using `themes/nebruma.css`, override the system preference by setting `data-nebruma="light"` or `data-nebruma="dark"` on `<html>` or any ancestor container:

```html
<html data-nebruma="light">
```

To lock to a single flavour, include `themes/nebruma-dark.css` or `themes/nebruma-light.css` instead.

## Develop

```sh
npm install
npm run build   # regenerate themes/*.css
npm test        # validate CSS braces, token coverage and style defaults
```

## Licence

MIT
