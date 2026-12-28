# TheCode end-to-end tests

Playwright tests of the [browser extension](../apps/extension/README.md): it loads in a real browser,
its popup works and it injects nothing while no key is set. The extension is loaded from
`apps/extension/`.

## Prerequisites

Node.js and npm (CI uses Node 26). Chrome only loads extensions in a persistent, non-headless
Chromium, so a display is needed (CI uses `xvfb`).

## Run

From `e2e/`, the first time:

```bash
npm ci
npx playwright install chromium
```

Then:

```bash
npm test             # from e2e/
make test-e2e        # from the repository root
```
