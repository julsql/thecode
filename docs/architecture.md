# Architecture and contribution notes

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

## CI and releases

- `conformance.yml` runs the shared vectors on every pull request; `android.yml`, `api.yml`,
  `cli.yml` and `extension.yml` run when their component (or what they depend on) changes.
- `security.yml` looks for committed secrets and vulnerable dependencies, and scans the code and the
  website image.
- A push to `main` touching the website or the API builds a Docker image, pushes it to GHCR and
  notifies Keel, which redeploys it on Kubernetes.
- `release-please` opens a single release pull request for the whole repository; tags and changelogs
  are per component. Publishing to the stores is done separately.
