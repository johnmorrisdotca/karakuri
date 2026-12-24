---
title: Plain HTML and CDNs
section: how-to
order: 20
description: Put a puzzle on a plain page with one module script from jsDelivr or unpkg.
---

A page needs no build step: one module script from a CDN defines the `<karakuri-board>` element, and the tag draws a puzzle you can play.

## jsDelivr

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Karakuri from jsDelivr</title>
  </head>
  <body>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/karakuri@0/dist/element-define.js"></script>
<karakuri-board game="tube-sort" level="1" width="480"></karakuri-board>
  </body>
</html>
```

## unpkg

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Karakuri from unpkg</title>
  </head>
  <body>
<script type="module" src="https://unpkg.com/@johnmorrisdotca/karakuri@0/dist/element-define.js"></script>
<karakuri-board game="tube-sort" level="1" width="480"></karakuri-board>
  </body>
</html>
```

## Notes

- Use `<script type="module">`. The package is ES modules.
- The address names the major version (`@0`), so a new major version never replaces yours by itself.
- The demo's "Put it in your page" writes the tag for the game and the level you choose.
