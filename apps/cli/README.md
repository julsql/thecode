# thecode (CLI)

Python command-line client of [TheCode](../../README.md). Its messages and `--help` are in French.

## Features

- Same v2 algorithm as the other clients (v1 with `--algo 1`)
- Local vault, encrypted transfer and optional account sync

## Getting started

### Prerequisites

Python 3.11 or later; on Linux, `xclip` or `xsel` for the clipboard.

### Installation

```sh
cd apps/cli
pip install .        # or pip install -e . for development
```

### Run

```sh
thecode -p <key> <site>               # copies the password
python -m thecode.cli -p <key> <site> # without installing, dependencies present
```

## Configuration

Vault, default settings and session are stored in `~/.config/thecode/` (or `$XDG_CONFIG_HOME`).

## Usage

`-p` (master key) is required except with `--list`, `--defaults`, `--save-defaults`, `--login`,
`--register` and `--logout`.

| Option | Role |
| --- | --- |
| `-s` | Print the password |
| `-l N` | Length, 4 to 40 |
| `--no-lower`, `--no-upper`, `--no-symbols`, `--no-numbers` | Disable a character set |
| `--account NAME`, `--algo {1,2}` | Site account, algorithm |
| `--fingerprint`, `--variants` | Check the key, list possible passwords |
| `--save`, `--alias DOMAIN`, `--renew`, `--list`, `--vault PATH` | Vault |
| `--save-defaults`, `--defaults` | Default settings |
| `--export`, `--import CODE` | Encrypted transfer (`TC2`) |
| `--register EMAIL` (`--code`), `--login EMAIL`, `--logout`, `--sync`, `--endpoint URL` | Account |

More: [docs/cli.md](../../docs/cli.md).

## Tests

```sh
pip install -e '.[test]'
pytest
```

## License

[MIT](LICENSE).
