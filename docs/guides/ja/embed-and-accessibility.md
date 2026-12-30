---
title: 埋め込みとアクセシビリティ
section: how-to
order: 13
description: プレイヤーとカスタム要素の設定、操作方法、アクセシビリティを紹介します。
---

## プレイヤーとタグ

プレイヤーは `@johnmorrisdotca/karakuri/play` の `mountKarakuri(host, options)` です。タグは `@johnmorrisdotca/karakuri/element/define` の `<karakuri-board>` で、クラスだけなら `@johnmorrisdotca/karakuri/element` から読み込めます。各ゲームのルールはメインのエントリーポイント `@johnmorrisdotca/karakuri` に、ゲームごとの名前空間（`gridEscape`、`tubeSort`、`nutsAndBolts`、`pinRescue`、`ropeCut`、`stretchGrabber`、`saveTheCharacter`、`choiceStory`）として入っています。レベル一覧は `@johnmorrisdotca/karakuri/levels`、物理エンジンだけを使う場合は `@johnmorrisdotca/karakuri/physics` です。

```ts no-check
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

const board = mountKarakuri(host, {
  game: "rope-cut",          // one of the eight ids above
  level: 3,                  // from 1
  lang: "ja",                // "en" or "ja"; the page's language if left out
  ui: "board",               // "full" (default) draws a bar, a result card and buttons; "board" is the canvas alone
  room: () => window.innerHeight - 280,  // the most height the board may take, if the page keeps more round it than the default allows
  onStatus: ({ level, status, text, info }) => { /* "playing" at the start, then "won" or "lost"; text and info are words in the player's language */ },
});
board.restart();             // the same level again
board.setLevel(4);           // another level of the same game
board.advance(60);           // step the game 60 sixtieths of a second now (with clock: "manual", the only thing that moves time)
board.destroy();
```

タグでは同じ設定を属性で指定できます。`game`、`level`、`lang`、`ui`、`clock`（`real` または `manual`）が使えます。`karakuri-status` イベントの `detail` には `{ game, level, status, result, text, info }` が入ります。メソッドは `restart()` と `setLevel(n)` が使えます。

## ルールとコントローラー

このパッケージではゲームを `Controller` として扱います。`/play` の `createController(game, level)` は、ページなしで使えるコントローラーを返します。`pointerDown`、`pointerMove`、`pointerUp`、`tick`、`draw` が使え、`snapshot()` で素のデータを読み取れます。レベルの状態を扱う処理はすべて、各ゲームの名前空間にある純粋関数です。素の状態データを受け取り、新しい状態を返します。

## 埋め込みビルダーとホスト側の設定

[埋め込みビルダー](https://johnmorrisdotca.github.io/karakuri/builder.html?lang=ja)では、選んだレベルをプレビューで遊べます。カスタム要素、iframe、ESモジュール、React 19、Vue、Svelte、Angular、HTML、iframe URL から選んで、**コードをコピー**を押します。**このレベルへのリンクをコピー**で、設定と選んだタブを含むリンクをコピーできます。**最初からやり直す**で設定を元に戻します。

**埋め込みページを開く**を押すと、選んだパズルが新しいタブで開きます。パネルには、ガイドへのリンクとゲームのクレジットもあります。ゲームはストレージを読み取りません。

`size` は小・中・大（320・480・640px）から選べます。必要に応じてピクセル単位の `width`、端末に合わせる・ライト・ダークの `theme`、読み上げ用の `label`、`controls` を指定できます。既存の `ui` も引き続き full/board を指定する別名として使えます。`keyboard` は初期状態でオンです。`keyboard-step` で矢印キーの移動量を指定できます（初期値はゲーム内の10単位で、Shift を押すと常に1単位です）。

すべての属性は対応するプロパティに反映されます（ハイフン付きの名前には `keyboardStep` が対応します）。`mount`、`restart()`、`setLevel()` は引き続き使えます。`options` には、標準のマウント設定すべてと、コールバック、盤に使える高さを返す関数、ゲームに合ったホスト側の `controller` を渡せます。表示や時計の設定を変えても、標準のコントローラーと進行状況は保たれます。`defineBoard` には独自のタグ名を渡せます。サーバーでは何もせず、安全に呼び出せます。SDK の `MountOptions` に `controller`、`keyboard`、`keyboardStep` が加わりました。`karakuri-status` の `detail` はそのままで、イベントはシャドウルートを越えて伝わるようになりました。`karakuri-change`、`karakuri-load`、`karakuri-error` も使えます。[埋め込みガイド（英語）](../../embeds.md)をご覧ください。

## Angular

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/karakuri/element/define";

@Component({
  selector: "app-level",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<karakuri-board game="rope-cut" level="2" (karakuri-status)="seen($event)"></karakuri-board>`,
})
export class LevelComponent {
  seen(event: Event) { console.log((event as CustomEvent).detail.status); }
}
```

## アクセシビリティ

- **盤に名前が付き、結果が読み上げられます。** キャンバスはフォーカスできるプレイエリアです（キーボード操作を無効にすると画像になります）。ラベルにはゲーム名とレベル（「チューブ仕分け、レベル3。」など）、ルールが入ります。結果（「12回で、どのチューブも一つの色になりました。」など）とレベルの文言は、読み上げを割り込ませないライブリージョンに入ります。フォーカスを移さなくても、スクリーンリーダーでレベルの結果が分かります。
- **ボタンはブラウザー標準のボタンです。** 「やり直す」「前のレベル」「次のレベル」は、1辺が44ピクセル以上で、ラベルは英語か日本語です。Tab で移動し、Enter または Space で押せます。`ui: "board"` の場合は、ページ側でボタンを描画します。
- **盤はポインターで操作します。** どのゲームも指、マウス、ペンで遊べます。タップだけのゲームではページをそのままスクロールできます。ドラッグするゲームでは、盤の上だけスクロールを止めます。**キャンバスにフォーカスすると、キーボードでも操作できます。** 矢印キーで表示されたカーソルを動かします。Shift を押すと1単位ずつ移動し、Enter または Space でタップやドラッグの開始・終了、Escape で取り消し、Home で中央に戻ります。読み上げを割り込ませないライブリージョンで、カーソルの座標と押しているかどうかを知らせます。タッチやマウスと同じコントローラーのポインターメソッドを使います。
- **色には意味があり、形も手がかりになります。** 危険なものは赤く、溶岩やトゲ、赤い玉、レーザーなどの形でも分かります。安全な場所には破線と星の印が付きます。チューブの中身は色ごとに小さな形が付いているので、色合いだけに頼らず見分けられます。
- **動きはゲームの一部です。** 物理を使うゲームでは、物理の計算で物体が動きます。明記されている場合を除き、タイマーでレベルが動くことはなく、時間に追われることもありません。`prefers-reduced-motion`（動きを減らす設定）が有効な場合は結果カードのぼかしがなくなり、`clock: "manual"` にするとページ側が進めるまで時間が止まります。ゲーム自体をゆっくりにしたり、止めたりする設定はまだありません。
- **ライトとダーク**はページの設定に従い、色はすべてカスタムプロパティです（[テーマ](../../../README.md#theming--テーマ)）。色の組み合わせのコントラスト比は、まだ WCAG の基準に照らして測っていません。
- **未対応。**日本語はまだ、母語とする人による確認を受けていません（[言語](../../../README.md#languages--言語)）。
