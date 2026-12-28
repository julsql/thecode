# TheCode API

Optional sync service of [TheCode](../../README.md): accounts and end-to-end encrypted storage of vaults
and default settings. FastAPI and PostgreSQL.

> [thecode-api.julsql.fr](https://thecode-api.julsql.fr)

## Features

- Zero knowledge: never sees a master key, a password or a readable vault entry
- Email (Argon2id), Google and Apple sign-in, device management, export and deletion
- Encrypted vault and settings sync (merging happens on clients), Stripe plans

## Getting started

### Prerequisites

Python 3.11+ and PostgreSQL, for example:

```sh
docker run -d --name thecode-db -p 5432:5432 -e POSTGRES_USER='<user>' \
  -e POSTGRES_PASSWORD='<password>' -e POSTGRES_DB=thecode postgres:18-alpine
export THECODE_DATABASE_URL='postgresql+psycopg://<user>:<password>@localhost:5432/thecode'
```

### Installation

```sh
cd apps/api
python3 -m venv .venv && . .venv/bin/activate
pip install -e '.[test]'
alembic upgrade head
```

### Run

```sh
uvicorn thecode_api.main:app --reload   # http://localhost:8000
```

## Configuration

Environment variables (or `.env`) prefixed `THECODE_`; full list in `thecode_api/config.py`.

| Variable | Role |
| --- | --- |
| `THECODE_ENVIRONMENT` | `production` enforces a JWT secret |
| `THECODE_DATABASE_URL` | PostgreSQL URL (default in `thecode_api/config.py`) |
| `THECODE_JWT_SECRET` | Token signing secret, required in production |
| `THECODE_REGISTRATION_MODE` | `open` (default), `quota`, `invite` (`THECODE_INVITE_CODE`) or `closed` |
| `THECODE_CORS_ORIGINS`, `THECODE_SITE_URL` | Browser origins, website for email links |
| `THECODE_GOOGLE_CLIENT_ID`, `THECODE_GOOGLE_EXTRA_CLIENT_IDS` | Google sign-in; empty disables |
| `THECODE_APPLE_CLIENT_IDS`, `THECODE_APPLE_WEB_CLIENT_ID` | Apple sign-in; empty disables |
| `THECODE_APPLE_TEAM_ID`, `_KEY_ID`, `_PRIVATE_KEY` | Apple token revocation |
| `THECODE_MAIL_TRANSPORT` | `log` or `smtp` (with `THECODE_MAIL_*`) |
| `THECODE_PLANS_ENABLED` | Free plan limits (default true) |
| `THECODE_STRIPE_SECRET_KEY`, `_PRICE_ID`, `_WEBHOOK_SECRET` | Payments: all three or none |

## Usage

OpenAPI documentation on `/docs`; health on `/health` and `/ready`; routes under `/v1/`. Protocol:
`shared/spec/vault-sync.md` and `default-settings.md`.

More: [docs/api.md](../../docs/api.md).

## Tests

```sh
ruff check .
python -m pytest   # Docker required unless THECODE_TEST_DATABASE_URL is set
```

## Deployment

A push to `main` builds the image and **redeploys production** on Kubernetes; migrations are applied
with `alembic upgrade head`.

## License

[Apache 2.0](../../LICENSE).
