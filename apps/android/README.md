# TheCode Android app

Android app (Java, Material 3) of [TheCode](../../README.md), with a system autofill service.

## Features

- Password generation (length 4 to 40, character classes), strength and fingerprint
- Local vault unlocked with biometrics or master key
- Autofill (Android 8.0+) with biometric authentication
- Transfer by QR code or file, optional encrypted account

## Getting started

### Prerequisites

Android Studio or the Android SDK 37 (`ANDROID_HOME`), JDK 17 or later.

### Run

From `apps/android/`, with a device or emulator:

```sh
./gradlew installDebug    # or assembleDebug to only build the APK
```

## Usage

Enable autofill in Settings → Passwords → Autofill service → TheCode.

More: [docs/android.md](../../docs/android.md).

## Tests

```sh
./gradlew test
```

Vectors come from `shared/test-vectors.json`. CI also runs `./gradlew :app:lintDebug`.

## License

[Apache 2.0](LICENSE).
