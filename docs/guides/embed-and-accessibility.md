---
title: Embedding and accessibility
section: how-to
order: 13
description: Player and custom element options, controls and accessibility.
---

## The player and the tag

The player is `mountKarakuri(host, options)` from `@johnmorrisdotca/karakuri/play`, and the tag is `<karakuri-board>` from
`@johnmorrisdotca/karakuri/element/define` (its class alone is `@johnmorrisdotca/karakuri/element`). The rules of every game are in the main entry
`@johnmorrisdotca/karakuri` (a namespace for each: `gridEscape`, `tubeSort`, `nutsAndBolts`, `pinRescue`, `ropeCut`, `stretchGrabber`, `saveTheCharacter`, `choiceStory`), the level lists in
`@johnmorrisdotca/karakuri/levels`, and the physics core on its own in `@johnmorrisdotca/karakuri/physics`.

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

The tag takes the same things as attributes: `game`, `level`, `lang`, `ui` and `clock` (`real` or `manual`), fires `karakuri-status` with `{ game, level, status, result, text, info }` in `detail`, and has the methods `restart()` and `setLevel(n)`.

## Rules and controllers

A game of the package is a `Controller`: `createController(game, level)` from `/play` gives one without a page, with `pointerDown`, `pointerMove`, `pointerUp`, `tick` and `draw`, and `snapshot()` for plain data to read.
Everything that thinks about a level is a pure function on plain state in its own namespace: a state in, a new state out.

## Embed builder and host options

[Build a puzzle-game embed](https://johnmorrisdotca.github.io/karakuri/builder.html) and play the level in the preview. Choose Custom element, iframe, ES module, React 19, Vue, Svelte, Angular, Plain HTML or iframe URL, then select **Copy code**. **Copy a link to this level** saves the settings and selected tab in the link. **Start again** resets the settings.

**Open the embed page** shows the chosen puzzle in a new tab. The panel also links to the guides and shows the game's credit. The game reads no storage.

`size` is small/medium/large (320/480/640px), with optional pixel `width`, device/light/dark `theme`, spoken `label` and `controls`. The existing `ui` remains a full/board alias. `keyboard` defaults on; `keyboard-step` sets arrow movement (10 game units by default, with Shift always one).

Every attribute reflects to a property (`keyboardStep` for the hyphenated name). `mount`, `restart()` and `setLevel()` remain; `options` accepts all native mounted choices, callbacks, a room function and a matching host `controller`. Presentation/clock changes preserve the native controller and progress. `defineBoard` accepts custom tags and safely does nothing on a server. The SDK adds `controller`, `keyboard` and `keyboardStep` to `MountOptions`; `karakuri-status` keeps its detail, now bubbling across shadow roots, with `karakuri-change`, `karakuri-load` and `karakuri-error` available too. See [the embed guide](../embeds.md).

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

## Accessibility

- **The board is named and its result is spoken.** The canvas is a focusable play area with a label (or an image when keyboard is disabled) that says the game, the level and its rules ("Tube Sort, level 3." and the rules), and the result ("Every tube is one colour, in 12 pours.") and the level's line are in a polite live region, so a screen reader hears how a level ended without moving focus.
- **The buttons are real buttons.** Restart, Previous and Next level are native buttons, at least 44 pixels square, with labels in English or Japanese, so they are reached with Tab and pressed with Enter or Space. With `ui: "board"` the page draws its own.
- **A board is played by pointer.** A finger, a mouse or a pen plays every game; a game that only needs taps leaves the page its own scrolling, and one that reads a drag stops it only on the board. **The focused canvas also accepts the keyboard.** Arrows move a visible cursor; Shift moves one game unit, Enter/Space taps or starts/ends a drag, Escape cancels, and Home centres it. A polite live region reports cursor coordinates and pressing state. This uses the same controller pointer methods as touch and mouse.
- **Colour carries a meaning, with shape beside it.** Danger is red and also a shape (lava and spikes, a red blob, a laser), safe places are dashed and starred, and the colours of the tubes' contents each carry a small shape, so two colours are not told apart by hue alone.
- **Motion is the game.** The physics games move because they are physics; a level never moves on a timer except where it says so, and nothing is timed against you. Under `prefers-reduced-motion` the result card drops its blur, and `clock: "manual"` holds time still until the page advances it. There is no setting yet that slows or stills the games themselves.
- **Light and dark** follow the page, and every colour is a custom property (see [Theming](../../README.md#theming--テーマ)); the colour pairs have not been measured against WCAG contrast ratios.
- **Not yet.** The Japanese has not been read by a native reader (see [Languages](../../README.md#languages--言語)).
