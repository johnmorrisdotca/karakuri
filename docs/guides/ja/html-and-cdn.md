---
title: 素の HTML と CDN
section: how-to
order: 20
description: jsDelivr か unpkg のモジュールスクリプト1つで、普通の HTML ページにパズルを置きます。
---

ビルドは必要ありません。CDN のモジュールスクリプト1つで `<karakuri-board>` 要素が使えるようになり、タグを書くと遊べるパズルが表示されます。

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

## 補足

- `<script type="module">` を使います。このパッケージは ES モジュールです。
- アドレスにはメジャーバージョン（`@0`）が入っているので、新しいメジャーバージョンに勝手に切り替わることはありません。
- デモの「自分のページに入れる」では、選んだゲームとレベルのタグを作れます。
