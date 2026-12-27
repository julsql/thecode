# TheCode Android App

> Official Android application of **TheCode**\
> Deterministic, local generation of secure passwords.

## Overview

This Android app generates **unique per-site passwords** from:

- a **secret key** that only you know;
- a **site name** (e.g. `google.com`), with an optional username and counter.

The same `(key, site)` pair always produces the same password. No password is stored or
transmitted: each one is recomputed locally. Without an account, the app contacts no server.

The app reproduces the look and behaviour of the iOS / macOS app, using **Java + XML** and
**Material Design 3**.

## Features

- **v2** algorithm: `PBKDF2-SHA256` (600,000 iterations) on the key, then `HMAC-SHA256` over the
  site, the username and the counter, and conversion into a custom base. v1 (`SHA-256`) remains
  available for one-off generation, to find a password set before v2
- Adjustable length from **4 to 40 characters**
- Choice of character classes: lowercase, uppercase, symbols, digits
- Key strength indicator and key fingerprint (to check what you typed)
- Dark / light / system theme
- One-tap copy to the clipboard, sharing through any app
- **Local vault** (optional): each site's settings and username, never the password; renewal by
  counter, linked domains
- Vault unlocked with **biometrics** or the device code, otherwise with the master key; "Lock" closes
  the whole session
- **Transfer without an account** by encrypted QR code (camera) or file (`TC2`)
- **Optional account** (email/password or Google): the vault and the default settings synchronise
  automatically, end-to-end encrypted (per-account salt, AES-256-GCM bound to each entry id)
- Account deletion from the app
- **System autofill** (Android 8.0+) with username and biometric authentication — the equivalent of
  the Apple AutoFill extension

## Autofill

Once the service is enabled in **Settings → Passwords → Autofill service → TheCode**, the app acts
on the detected `password` fields (native apps or WebView):

1. The system detects a password field and calls `TheCodeAutofillService`.
2. The service identifies the **domain** (web or package name) and, if the vault knows it, the
   **username**, then offers a **"TheCode pour <domain>"** suggestion.
3. If the user picks it, **`AutofillAuthActivity`** triggers a `BiometricPrompt`.
4. Once authenticated, the password is generated on the fly from the stored key and filled in.

No password is ever persisted. `onSaveRequest` does not save the typed password: with a signed-in
account, it only offers to add the site and username to the vault when that password is the one
TheCode would have computed.

## Tech stack

| Item              | Choice                                  |
| ----------------- | --------------------------------------- |
| Language          | **Java 17**                             |
| UI                | **XML + Material Components 3**         |
| `minSdk`          | 24 (Android 7.0)                        |
| `targetSdk`       | 36                                      |
| `compileSdk`      | 37                                      |
| Build             | Gradle 9.8 / AGP 9.5                    |
| Encrypted storage | `EncryptedSharedPreferences` + Keystore |
| QR                | ZXing + CameraX                         |
| Unit tests        | JUnit 4                                 |

## Architecture

```
app/src/main/java/fr/juliette/thecode/
├── Code.java                 ← v1 algorithm (port of PasswordUtils.swift)
├── CodeV2.java               ← v2 algorithm (PBKDF2 + HMAC)
├── Generator.java            ← v1 / v2 choice, settings → password
├── Preferences.java          ← settings (SharedPreferences) and secrets (EncryptedSharedPreferences)
├── SessionLock.java          ← session and lock grace period
├── AutoSync.java             ← automatic synchronisation
├── KeyStrength.java          ← key strength
├── Fingerprint.java          ← key fingerprint
├── LaunchActivity.java       ← splash + theme setup
├── MainActivity.java         ← Material 3 main screen
├── VaultActivity.java        ← vault, account, synchronisation
├── autofill/
│   ├── TheCodeAutofillService.java   ← Android Autofill service
│   ├── AutofillAuthActivity.java     ← transparent screen + BiometricPrompt
│   ├── StructureParser.java          ← username / password field detection
│   ├── DomainNormalizer.java         ← domain canonicalisation
│   └── PublicSuffixList.java         ← Public Suffix List
├── vault/
│   ├── Vault.java, VaultEntry.java   ← vault and merge
│   ├── VaultLock.java                ← vault lock
│   ├── Sync.java, SyncScheduler.java ← sync API client
│   ├── Transfer.java                 ← encrypted transfer (TC2)
│   └── DefaultSettings.java          ← synchronised default settings
└── transfer/
    └── TransferActivity.java, Qr*.java ← QR code: rendering, camera scan, reassembly
```

The algorithms are deliberately isolated (`Code.java`, `CodeV2.java`) so they can be tested on the
JVM, without any Android dependency.

## Test vectors

The tests check conformance with the monorepo's shared vectors (`shared/test-vectors.json`, copied
into `app/src/test/resources`):

| Algo | Key    | Site   | Password (length 20, all character sets) |
| ---- | ------ | ------ | ---------------------------------------- |
| v1   | `clef` | `site` | `u8YfpdVdK*#Bpy6(9f*5`                   |
| v1   | `c`    | `s`    | `wDwWUk$@<%r1f:YvVqUI`                   |
| v2   | `clef` | `site` | `h4XOFa2UFJL*xB3f*bc:`                   |

## Build & run

### Prerequisites

- A recent Android Studio (compatible with AGP 9.5)
- JDK 17 or later (CI uses 25)
- Android SDK 37 installed (`ANDROID_HOME` set for command-line builds)

### Run the app

From `apps/android/`, with a device or emulator connected:

```bash
./gradlew installDebug
```

`./gradlew assembleDebug` builds the APK without installing it.

### Run the unit tests

```bash
./gradlew test
```

CI also runs `./gradlew :app:lintDebug`.

## Security

- The master key is stored only in `thecode.secure.prefs`, encrypted by
  `EncryptedSharedPreferences` and backed by the hardware Keystore, along with the sync tokens. If
  the Keystore is unavailable, it is not persisted rather than written in clear text.
- The key is **never** sent off the device.
- No password is saved, neither on the device nor on the server.
- Android backups (cloud, device transfer) are **disabled**.
- All computations happen on the device.

## License

Distributed under the Apache License 2.0 — see `LICENSE`.
