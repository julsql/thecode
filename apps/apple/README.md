# TheCode Apple apps

iOS, iPadOS and macOS apps (Swift) of [TheCode](../../README.md), with AutoFill credential providers.

> [App Store](https://apps.apple.com/app/thecode-password-manager/id6753169043)

## Features

- Offline password generation, key strength and fingerprint
- Local vault unlocked with Face ID, Touch ID, passcode or master key
- AutoFill of username and password in Safari and apps
- Transfer by QR code or file, optional account (email, Google, Apple)
- Master key stored in the device keychain only

## Getting started

### Prerequisites

macOS with Xcode. Targets iOS / iPadOS 15.0+ (15.6+ for AutoFill) and macOS 14.6+.

### Run

Open `thecode.xcodeproj` and run the `TheCode` or `TheCode for Mac` scheme. Files copied from
`shared/apple/` must be edited there, then `make sync-shared` from the repository root.

## Configuration

"Continue with Google" is hidden until `GOOGLE_IOS_CLIENT_ID` is set in the project build settings (an
OAuth client of type iOS for bundle id `fr.julsql.thecode`). The same id, and the bundle id for Sign in
with Apple, must be accepted by the [API](../api/README.md#configuration).

More: [docs/apple.md](../../docs/apple.md).

## Usage

Enable AutoFill in Settings → Passwords → Password Options (iOS) or System Settings → General →
AutoFill & Passwords (macOS).

## Tests

```sh
make test-conformance-apple   # from the repository root, needs an iOS simulator
```

## License

[Apache 2.0](LICENSE).
