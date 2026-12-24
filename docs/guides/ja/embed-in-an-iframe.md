---
title: iframe で埋め込む
section: how-to
order: 21
description: iframe 1つで、ほかのサイトに遊べるパズルを表示します。
---

埋め込みページは、アドレスの指定に合わせてパズルを1つ表示します。あなたのページにスクリプトは必要ありません。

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

| 設定 | 指定できる値 | 指定しない場合 |
| --- | --- | --- |
| `game` | `save-the-character`, `pin-rescue`, `nuts-and-bolts`, `stretch-grabber`, `grid-escape`, `rope-cut`, `tube-sort`, `choice-story` | `tube-sort` |
| `level` | 1から、そのゲームの最後のレベルまで | 1 |
| `width` | 100〜2000ピクセル | 480 |
| `lang` | `en`、`ja`、`fr` | 英語 |

すべての設定は[パズルの埋め込み（英語）](../../embeds.md)をご覧ください。
