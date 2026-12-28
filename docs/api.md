# Sync API

## Zero knowledge

The service never sees a master key, a generated password, or a readable vault entry.

- Each vault entry (and the default settings) is encrypted on the client with **AES-256-GCM**, with
  the entry id as associated data, so a block cannot be replayed under another id.
- The encryption key is derived on the client from the master key and a **per-account salt**
  (`kdf_salt`, 16 random bytes drawn by the server at account creation and returned with the
  tokens).
- The server stores opaque blocks, a revision number and timestamps, and merges nothing: merging
  happens on the clients (`shared/spec/vault-merge.md`).

What it does hold: the account email, the account password as an **Argon2id** hash (none for
Google- or Apple-only accounts), refresh tokens and the list of connected devices.

Full protocol: `shared/spec/vault-sync.md` and `shared/spec/default-settings.md`.

## Endpoints

| Route                                             | Purpose                                                |
| ------------------------------------------------- | ------------------------------------------------------ |
| `GET /health`, `GET /ready`                       | Liveness / readiness probes                            |
| `GET /v1/billing/plans`                           | Offers and their limits                                |
| `POST /v1/billing/checkout`, `/portal`            | Stripe subscription and customer portal                |
| `POST /v1/billing/webhook`                        | Stripe events (signed)                                 |
| `POST /v1/account/code`                           | Redeem a code on an existing account                   |
| `GET /v1/auth/registration`                       | Registration mode and public sign-in client ids        |
| `POST /v1/auth/register`, `/login`                | Email/password account                                 |
| `POST /v1/auth/google`, `/apple`                  | Sign in with Google / Apple (ID token)                 |
| `POST /v1/auth/refresh`, `/logout`                | Token rotation, sign-out                               |
| `GET /v1/auth/me`                                 | Account state, `kdf_salt`                              |
| `POST /v1/auth/verify`, `/verify/resend`          | Email address confirmation                             |
| `POST /v1/auth/password/forgot`, `/reset`         | Password reset                                         |
| `GET /v1/vault?since=`, `POST`, `DELETE`          | Pull, push, delete encrypted vault entries             |
| `GET /v1/settings`, `PUT`                         | Encrypted default settings                             |
| `GET /v1/account/devices`, `DELETE /devices/{id}` | Connected devices                                      |
| `POST /v1/account/password`, `/email`             | Change password / email                                |
| `DELETE /v1/account/google`, `/apple`             | Unlink a sign-in provider                              |
| `GET /v1/account/export`                          | Export of everything the account holds                 |
| `DELETE /v1/account`                              | Account deletion (Apple tokens are revoked on the way) |

The interactive OpenAPI documentation is served at `/docs`.
