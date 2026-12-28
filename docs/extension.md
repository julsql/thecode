# Browser extension internals

## How it works

1. You open the extension popup
2. You enter your master key
3. The background service worker holds the key in `storage.session` (memory only)
4. When you visit a site, the extension:

- detects password fields
- identifies the domain and, if the vault knows it, the login
- computes the deterministic password
- offers to fill it into the form

The key survives service worker restarts, but not a browser restart: it must then be re-entered.

## Security

- Your master key is not logged, not synced, and never written to disk (`storage.session` only)
- Generated passwords are never saved — only inserted into the active field
- The vault screen opens with the master key, compared in constant time; no fingerprint of the key
  is ever stored
- Without an account, the extension contacts no server

## Permissions and data

| Permission                    | Why                                                                                                   |
| ----------------------------- | ----------------------------------------------------------------------------------------------------- |
| `storage`                     | Vault, settings and sync session on the device; master key in `storage.session`                       |
| `activeTab`                   | Know the current tab's site when the popup opens                                                      |
| `identity`                    | Only for the optional "Continue with Google" sign-in (`launchWebAuthFlow`, scopes `openid email`)     |
| `<all_urls>` + content script | Find password fields on any login page and offer the computed password; nothing from the page is sent |

With a sync account, the server receives the account email, the account password (kept as an
Argon2id hash) or the Google ID token, and the vault encrypted end to end. No analytics, no
tracking, no remote code. Store answers: [store-privacy.md](store-privacy.md); policy:
https://thecode.julsql.fr/en/privacy.

## Manifests

- Chrome/Edge/Brave use `manifest-chrome-brave-edge.json` (service worker), also the default
  `manifest.json`
- Firefox desktop uses `manifest-safari-firefox.json` (background scripts)
- MV3 service workers may stop/restart at any moment — the key lives in `storage.session`, never on
  disk
