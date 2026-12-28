# TheCode

Deterministic password manager: one master key plus a site name gives you the same password every
time, on every device. No password is ever stored — each one is recomputed on demand.

- **Algorithm v2**: PBKDF2-SHA256 (600,000 iterations) on the master key, then HMAC-SHA256 over the
  site, the login and a counter. v1 (`SHA-256(site + key)`) is only kept for one-off generation, to
  find a password set on a site before v2.
- **Local vault** (optional): remembers each site's settings and username — never a password.
  Unlocked with biometrics in the apps, or with the master key in the extension, on the website and
  on devices without authentication. "Lock" locks the whole session.
- **Account and sync** (optional): email/password (every client, CLI included), Google on the
  graphical clients, Apple on the Apple apps and the website. Registration is open. The vault and the default settings sync automatically, end-to-end encrypted
  (per-account salt, AES-256-GCM bound to each entry id): the server only ever sees opaque blocks.
- **Transfer without an account**: encrypted QR code or file (`TC2` format).
- **Autofill**: Android autofill service, iOS/macOS AutoFill credential providers (with the
  username), in-page menu in the browser extension.
- Master key strength guidance, account deletion from the apps.
- No ads, no trackers, open source.

Five clients share one algorithm, plus an optional sync API — which is exactly why this is a
monorepo.

## Screenshots

<p align="center">
  <img src="docs/screenshots/website.png" alt="Website" width="90%">
</p>

### iPhone · Android

<p align="center">
  <img src="docs/screenshots/iphone-generate.png" alt="iPhone: generator" width="24%">
  <img src="docs/screenshots/iphone-vault.png" alt="iPhone: vault" width="24%">
  <img src="docs/screenshots/android-generate.png" alt="Android: generator" width="24%">
  <img src="docs/screenshots/android-autofill.png" alt="Android: autofill" width="24%">
</p>

### macOS

<p align="center">
  <img src="docs/screenshots/macos-generate.png" alt="macOS app" width="90%">
</p>

### Browser extensions

<p align="center">
  <img src="docs/screenshots/extension-popup.png" alt="Extension popup" width="49%">
  <img src="docs/screenshots/extension-autofill.png" alt="In-page suggestion" width="49%">
</p>

## Layout

| Path                                          | What it is                                                                      |
| --------------------------------------------- | ------------------------------------------------------------------------------- |
| `shared/`                                     | **Source of truth.** Test vectors, specs, fixtures, public suffix list          |
| [`apps/website/`](apps/website/README.md)     | Vue 3 + Vite web app — [thecode.julsql.fr](https://thecode.julsql.fr)           |
| [`apps/extension/`](apps/extension/README.md) | Browser extension (Chrome, Firefox desktop, Edge, Brave)                        |
| [`apps/android/`](apps/android/README.md)     | Android app (Java) with an autofill service                                     |
| [`apps/apple/`](apps/apple/README.md)         | iOS, iPadOS and macOS apps (Swift) with AutoFill credential providers           |
| [`apps/cli/`](apps/cli/README.md)             | Python CLI                                                                      |
| [`apps/api/`](apps/api/README.md)             | FastAPI sync service (zero-knowledge, PostgreSQL) — optional, deployed with k8s |
| [`e2e/`](e2e/README.md)                       | Playwright end-to-end tests of the extension                                    |
| `scripts/`                                    | Shared-file sync and conformance helpers                                        |

Specs live in `shared/spec/`: `algo-v2.md`, `vault-sync.md`, `vault-transfer.md`,
`vault-merge.md`, `vault-lock.md`, `default-settings.md`, `fingerprint.md`, `key-strength.md`.

## Why a monorepo

The same password must come out of all five clients, byte for byte. A one-character divergence
locks a user out of their accounts.

`shared/test-vectors.json` holds the frozen v1 and v2 vectors, and every client is tested against
that one file. Per-platform tests were not enough: Android and Apple each had their own
domain-normalisation tests, with different cases, and the divergence between them survived
precisely because neither suite tested the other's cases.

`shared/` is copied into each toolchain rather than referenced in place, because Xcode and Gradle
handle out-of-project references poorly. `scripts/check-shared.sh` fails the build if any copy
drifts from the source.

## Stack

| Component | Technologies                                        |
| --------- | --------------------------------------------------- |
| Website   | Vue 3, Vue Router, Vite, TypeScript, Vitest         |
| Extension | JavaScript, Manifest V3, Jest, Playwright           |
| Android   | Java 17, XML + Material Components 3, Gradle, JUnit |
| Apple     | Swift, Xcode                                        |
| CLI       | Python                                              |
| API       | FastAPI, SQLAlchemy, Alembic, PostgreSQL            |

## Prerequisites

Only what the component you work on needs:

- **Website, extension, end-to-end tests**: Node.js and npm (CI uses Node 26)
- **CLI and API**: Python 3.11+ (CI runs 3.11 and 3.15)
- **Android**: Android SDK (platform 37) and a JDK (CI uses 25; the sources target Java 17)
- **Apple**: macOS with Xcode
- **API tests or a local database**: Docker

## Getting started

```sh
git clone https://github.com/julsql/thecode.git
cd thecode
make setup              # local environment: CLI venv (apps/cli/.venv), npm deps, git hooks
make test-conformance   # shared vectors across implementations (includes the Android tests)
make test               # shared/ check, extension, website and CLI tests
make test-e2e           # Playwright on the extension
make pack-extension     # build the extension into dist/extension/
make sync-shared        # after editing anything in shared/
```

`make setup` does not cover the API or `e2e/`: before the first `make test-e2e`, run
`cd e2e && npm ci && npx playwright install chromium`. `make test-conformance` needs the Android
SDK (set `ANDROID_HOME`).

Apple conformance needs an iOS simulator, so it lives in its own target:

```sh
make test-conformance-apple
```

## Running the applications

| Component | From the repository root                                   | Details                            |
| --------- | ---------------------------------------------------------- | ---------------------------------- |
| Website   | `cd apps/website && npm install && npm run dev`            | [README](apps/website/README.md)   |
| Extension | `make pack-extension`, then load `dist/extension/<target>` | [README](apps/extension/README.md) |
| Android   | `cd apps/android && ./gradlew installDebug`                | [README](apps/android/README.md)   |
| Apple     | open `apps/apple/thecode.xcodeproj` in Xcode               | [README](apps/apple/README.md)     |
| CLI       | `pip install ./apps/cli`, then `thecode -p <key> <site>`   | [README](apps/cli/README.md)       |
| API       | `uvicorn thecode_api.main:app` (needs PostgreSQL)          | [README](apps/api/README.md)       |

## Configuration

The clients need no configuration to generate passwords. The optional sync API is configured
through `THECODE_*` environment variables (see [apps/api/README.md](apps/api/README.md)); Google
sign-in in the Apple apps needs a client id (see [apps/apple/README.md](apps/apple/README.md)).

## CI, deployment and releases

- `conformance.yml` runs the shared vectors on every pull request; `android.yml`, `api.yml`,
  `cli.yml` and `extension.yml` run when their component (or what they depend on) changes.
- `security.yml` looks for committed secrets and vulnerable dependencies, and scans the code and the
  website image.
- A push to `main` touching the website or the API builds a Docker image, pushes it to GHCR and
  notifies Keel, which redeploys it on Kubernetes.
- `release-please` opens a single release pull request for the whole repository; tags and changelogs
  are per component. Publishing to the stores is done separately.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). In short: never edit a copy of a `shared/` file — edit the
source and run `make sync-shared`.

The `v1` and `v2` sections of `shared/test-vectors.json` are **frozen**: those passwords are in
production. If conformance fails, fix the implementation, never the vector. Changes that alter an
existing password are listed in [docs/BREAKING-CHANGES.md](docs/BREAKING-CHANGES.md).

Commits follow [Conventional Commits](https://www.conventionalcommits.org).

## License

[Apache License 2.0](LICENSE) for the whole repository, except `apps/cli/`, which is under the
[MIT License](apps/cli/LICENSE).
