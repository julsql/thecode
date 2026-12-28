# TheCode

Deterministic password manager: one master key plus a site name gives you the same password on every
device, without storing it. Website, browser extension, Android, Apple and CLI clients, plus an
optional FastAPI sync service.

> [thecode.julsql.fr](https://thecode.julsql.fr) ·
> [App Store](https://apps.apple.com/app/thecode-password-manager/id6753169043) ·
> [Chrome](https://chromewebstore.google.com/detail/thecode/jeknefpalcipdlnbeboefonmnlejepen) ·
> [Firefox](https://addons.mozilla.org/fr/firefox/addon/thecode/)

<p align="center">
  <img src="docs/screenshots/website.png" alt="Website" width="90%">
</p>

<p align="center">
  <img src="docs/screenshots/iphone-generate.png" alt="iPhone: generator" width="24%">
  <img src="docs/screenshots/iphone-vault.png" alt="iPhone: vault" width="24%">
  <img src="docs/screenshots/android-generate.png" alt="Android: generator" width="24%">
  <img src="docs/screenshots/android-autofill.png" alt="Android: autofill" width="24%">
</p>

<p align="center">
  <img src="docs/screenshots/macos-generate.png" alt="macOS app" width="90%">
</p>

<p align="center">
  <img src="docs/screenshots/extension-popup.png" alt="Extension popup" width="49%">
  <img src="docs/screenshots/extension-autofill.png" alt="In-page suggestion" width="49%">
</p>

## Features

- v2 algorithm: PBKDF2-SHA256 (600,000 iterations) then HMAC-SHA256 over site, login and counter; v1
  kept for one-off generation of old passwords
- Optional local vault of site settings and usernames, never passwords
- Optional account: end-to-end encrypted sync (AES-256-GCM)
- Encrypted transfer by QR code or file without an account
- Autofill on Android, iOS, macOS and in browsers
- No ads, no trackers

## Components

- [`apps/website`](apps/website/README.md) — Vue web app
- [`apps/extension`](apps/extension/README.md) — Browser extension
- [`apps/android`](apps/android/README.md) — Android app
- [`apps/apple`](apps/apple/README.md) — iOS, iPadOS and macOS apps
- [`apps/cli`](apps/cli/README.md) — Python CLI
- [`apps/api`](apps/api/README.md) — Sync service (optional)
- [`e2e`](e2e/README.md) — End-to-end tests of the extension
- `shared/` — **Source of truth**: test vectors, specs (`shared/spec/`), fixtures
- `scripts/` — Shared-file sync and conformance helpers

Design and releases: [docs/architecture.md](docs/architecture.md).

## Getting started

### Prerequisites

Only what the component you work on needs: Node.js (website, extension, e2e), Python 3.11+ (CLI, API),
Android SDK and JDK (Android), Xcode (Apple), Docker (API tests).

### Installation

```sh
git clone https://github.com/julsql/thecode.git
cd thecode
make setup   # CLI venv, npm dependencies, git hooks (not the API nor e2e/)
```

### Run

See each component's README.

## Configuration

Generating passwords needs none. The sync service uses `THECODE_*` variables
([API](apps/api/README.md#configuration)); Google sign-in in the Apple apps needs a client id
([Apple](apps/apple/README.md#configuration)).

## Tests

```sh
make test-conformance         # shared vectors (needs ANDROID_HOME)
make test-conformance-apple   # needs an iOS simulator
make test                     # shared/ check, extension, website and CLI
make test-e2e                 # see e2e/README.md first
```

**Never edit a copy of a `shared/` file** (edit the source, then `make sync-shared`) **nor the frozen
v1/v2 test vectors**: those passwords are in production. See [CONTRIBUTING.md](CONTRIBUTING.md) and
[breaking changes](docs/BREAKING-CHANGES.md).

## Deployment

A push to `main` touching the website or the API **redeploys production**. `release-please` handles
tags and changelogs per component; store publication is separate.

## License

[Apache 2.0](LICENSE), except `apps/cli/` under [MIT](apps/cli/LICENSE).
