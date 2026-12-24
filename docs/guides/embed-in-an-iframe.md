---
title: In an iframe
section: how-to
order: 21
description: Show a playable puzzle in another site with one iframe.
---

The embed page draws one puzzle from what its address says. It needs no script on your page.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Karakuri in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/karakuri/embed/?game=tube-sort&amp;level=1&amp;width=480&amp;lang=en"
  title="Karakuri: tube-sort"
  width="480"
  height="920"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

| Setting | Values | Without it |
| --- | --- | --- |
| `game` | `save-the-character`, `pin-rescue`, `nuts-and-bolts`, `stretch-grabber`, `grid-escape`, `rope-cut`, `tube-sort`, `choice-story` | `tube-sort` |
| `level` | from 1 to the game's last level | 1 |
| `width` | 100 to 2000 pixels | 480 |
| `lang` | `en`, `ja`, `fr` | English |

See [puzzle embeds](../embeds.md) for every setting.
