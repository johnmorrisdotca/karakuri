# Agents: karakuri

- **Ports.** Only 8650 to 8674 (this repo's block): 8650 demo and dev server, 8651 browser tests, 8652 pictures, 8653 and up for anything else and for worktrees. Nothing here opens a port today: the demo tests and the README pictures serve `site/` to the browser through routes. A server or Playwright run of your own names its port explicitly, inside the block, and never falls back to a tool default. Check `lsof -iTCP:<port> -sTCP:LISTEN` before taking one.
