# Agents: karakuri

- **Ports.** Only 8650 to 8674 (this repo's block): 8650 demo and dev server, 8651 browser tests, 8652 pictures, 8653 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
- **Gate.** Run `pnpm check` for Biome lint, strict TypeScript, the build, Vitest with V8 coverage, the packed package and the source size check. Coverage thresholds in `vitest.config.ts` may only rise. Run `pnpm test:demo` for the Playwright browser tests in CI.
- **検証。** `pnpm check` で Biome、TypeScript の厳密な型検査、ビルド、Vitest のカバレッジ、配布パッケージ、ソースのサイズを確認します。カバレッジの下限は引き上げる場合だけ変更できます。CI のブラウザー試験は `pnpm test:demo` で実行します。
