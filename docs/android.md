# Android: autofill and security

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

## Security

- The master key is stored only in `thecode.secure.prefs`, encrypted by
  `EncryptedSharedPreferences` and backed by the hardware Keystore, along with the sync tokens. If
  the Keystore is unavailable, it is not persisted rather than written in clear text.
- The key is **never** sent off the device.
- No password is saved, neither on the device nor on the server.
- Android backups (cloud, device transfer) are **disabled**.
- All computations happen on the device.
