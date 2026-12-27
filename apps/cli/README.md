# thecode (CLI)

[![tests](https://github.com/julsql/thecode/actions/workflows/cli.yml/badge.svg)](https://github.com/julsql/thecode/actions/workflows/cli.yml)
[![Python](https://img.shields.io/badge/python-3.11%2B-blue)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

Command-line version of TheCode. It generates a deterministic password from a master key and a site,
with the same algorithm as the website, the extension and the apps (v2: PBKDF2-SHA256 +
HMAC-SHA256). No password is stored.

The CLI can also keep a local vault (each site's settings and username, never the password), transfer
it encrypted to another device, and synchronise it, end-to-end encrypted, with a TheCode account.

## Stack

Python, with `cryptography` and `pyperclip`; tests with `pytest`, linting with `ruff`.

## Prerequisites

Python 3.11 or later. Copying to the clipboard relies on `pyperclip`, which on Linux needs a
clipboard tool such as `xclip` or `xsel`.

## Installation

From the root of the cloned repository:

```bash
cd apps/cli
pip install .
```

Or in development mode:

```bash
pip install -e .
```

## Usage

```bash
thecode -p <key> <site>
```

Example:

```bash
thecode -p password google.com
```

`-p` is required, except for `--list`, `--defaults`, `--save-defaults`, `--login`, `--register` and
`--logout`.

The messages and `--help` of the CLI are in French.

### Without installing

With the dependencies installed, from `apps/cli/`:

```bash
python -m thecode.cli -p password google.com
```

### Generation

- `-p, --password`: master key
- `site`: site to generate the password for (e.g. `google.com`), canonicalised with the Public Suffix
  List
- `-s, --show`: print the password on stdout (by default it is copied to the clipboard)
- `-l, --length`: password length, from 4 to 40 (default: the one of the vault entry, otherwise the
  default setting)
- `--no-lower` / `--lower`: disable / enable lowercase letters
- `--no-upper` / `--upper`: disable / enable uppercase letters
- `--no-symbols` / `--symbols`: disable / enable symbols
- `--no-numbers` / `--numbers`: disable / enable digits
- `--account ACCOUNT`: account username, when several accounts exist for the site
- `--algo {1,2}`: algorithm version (default: 2). `--algo 1` finds a password set on a site before
  v2, without going through the vault
- `--fingerprint`: show the key fingerprint, to check it was typed correctly
- `--variants`: list the possible passwords when you forgot the settings of a site

An explicit option always wins, for the current command, over the vault entry and the default
settings.

## Configuration

### Vault

The vault lives in `~/.config/thecode/vault.json` (or `$XDG_CONFIG_HOME/thecode/`).

- `--save`: save the site and its settings in the vault
- `--alias DOMAIN`: attach a domain to the entry (`google.fr` and `youtube.com` then share the
  password of `google.com`), repeatable
- `--renew`: renew the password of an entry (increments its counter) and show the old and the new one
  side by side
- `--list`: list the vault entries
- `--vault VAULT`: use another vault location

### Default settings

Length and character sets used for a site that is not in the vault (factory values: 20, all sets).
They are kept in `~/.config/thecode/settings.json` (or `$XDG_CONFIG_HOME/thecode/`).

```bash
thecode --save-defaults -l 16 --no-symbols   # remember 16 characters, without symbols
thecode --save-defaults --symbols            # re-enable symbols, keep the rest
thecode --defaults                           # show the current settings
```

Length is bounded between 4 and 40, with at least one active set.

### Transfer without an account

```bash
thecode -p <key> --export              # print the encrypted vault (TC2 format)
thecode -p <key> --import 'TC2.…'      # merge it into the local vault
```

The code is encrypted with the master key: the apps, the extension and the website can read it too.

### Account and synchronisation

- `--register EMAIL`: create an account, on the free plan (asks for the account password)
- `--code CODE`: with `--register`, apply a code (full or lifetime plan)
- `--login EMAIL`: sign in (asks for the account password)
- `--logout`: forget the session on this device
- `--sync`: synchronise the vault then the default settings (pull, merge, push)
- `--endpoint ENDPOINT`: synchronisation service (default: `https://thecode-api.julsql.fr`)

The session is kept in `~/.config/thecode/session.json`. The vault and the settings leave end-to-end
encrypted (AES-256-GCM, key derived from the master key and the account salt): the server only sees
opaque blocks. For the settings, the most recent change wins.

## Tests

```bash
pip install -e '.[test]'
pytest
```

## License

MIT — see [`LICENSE`](LICENSE).
