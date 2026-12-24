---
title: Vite と webpack
section: how-to
order: 22
description: パッケージを入れて、Vite や webpack のプロジェクトでパズルを遊びます。
---

インストールします。

```sh
npm install @johnmorrisdotca/karakuri
```

## Vite

HTML ファイル：

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Karakuri with Vite</title>
  </head>
  <body>
    <div id="board" style="max-width: 480px"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

スクリプト：

```ts no-check
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

// <div id="board" style="max-width: 480px"></div>
mountKarakuri(document.getElementById("board")!, { game: "tube-sort", level: 1 });
```

## webpack

スクリプトが自分で表示先を作るので、ページ側の HTML は必要ありません。

```js no-check
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountKarakuri(box, { game: "tube-sort", level: 1 });
```

設定ファイル：

```js no-check
import { fileURLToPath } from "node:url";

export default {
  mode: "production",
  entry: "./src/index.js",
  output: { path: fileURLToPath(new URL("./dist", import.meta.url)), filename: "main.js" },
};
```
