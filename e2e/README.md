# TheCode end-to-end tests

Playwright tests of the [browser extension](../apps/extension/README.md) of [TheCode](../README.md).

## Features

- The extension loads in a real browser, its popup works, and nothing is injected while no key is set

## Getting started

### Prerequisites

Node.js and npm (CI uses Node 26). Chrome only loads extensions in a non-headless Chromium, so a display
is needed (CI uses `xvfb`).

### Installation

From `e2e/`:

```sh
npm ci
npx playwright install chromium
```

## Tests

```sh
npm test          # from e2e/
make test-e2e     # from the repository root
```
