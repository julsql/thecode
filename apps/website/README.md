# TheCode website

Landing page, documentation and in-browser password generator of [TheCode](../../README.md). Vue 3,
Vite and TypeScript.

> [thecode.julsql.fr](https://thecode.julsql.fr)

## Features

- Client-side generator with key strength and fingerprint
- Local vault (`localStorage`), transfer by QR code or file
- Optional account and sync, data export and deletion
- Tutorials, privacy policy, terms and download links

## Getting started

### Prerequisites

Node.js and npm (CI uses Node 26).

### Installation

From `apps/website/`:

```sh
npm install
```

### Run

```sh
npm run dev
npm run build
npm run preview
docker compose up -d --build   # nginx on http://localhost:8002
```

No environment variables are needed.

## Tests

```sh
npm test
```

Shared vectors: `make test-conformance` from the repository root.

## Deployment

A push to `main` touching the website or `shared/` runs conformance, builds the image and
**redeploys production**.

## License

[Apache 2.0](LICENSE).
