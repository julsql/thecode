# Apple apps: sign-in and security

## Continue with Google

Both apps offer Google sign-in for the sync account, next to email/password and Apple. No SDK:
`ASWebAuthenticationSession` + OAuth 2.0 authorization code with PKCE, no client secret. The Google
id_token is sent to `POST {endpoint}/v1/auth/google`.

The button is hidden until a client id is configured:

1. Google Cloud Console → APIs & Services → Credentials → _Create OAuth client ID_ → type **iOS**,
   bundle id `fr.julsql.thecode` (the same client serves the Mac app, which shares that bundle id).
2. In the Xcode project (project-level build settings, both configurations), set
   `GOOGLE_IOS_CLIENT_ID` to the client id, e.g. `123-abc.apps.googleusercontent.com`.
   - `Info.plist` key `GoogleIOSClientID` of both apps reads `$(GOOGLE_IOS_CLIENT_ID)`.
   - The redirect URL scheme (`com.googleusercontent.apps.123-abc`) is derived from it by
     `GOOGLE_IOS_REVERSED_CLIENT_ID` and registered in both `Info.plist`s: nothing else to edit.
3. Add the same client id to the API's accepted Google audiences.

Redirect URI used: `com.googleusercontent.apps.<id>:/oauth2redirect`.

The repository's project already sets a client id: replace it for your own build.

## Sign in with Apple

Native `AuthenticationServices` flow; the identity token is sent to `POST {endpoint}/v1/auth/apple`.
The bundle id must be listed in the API's accepted Apple audiences.

## Master key

Stored in the keychain, encrypted at rest and tied to this device. Shared with the AutoFill
extension through the app's keychain access group. Never written to the app group container, and
never leaves the device (earlier versions kept it in plain text there; it is migrated on first
launch).
