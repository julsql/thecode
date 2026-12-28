# CLI behaviour

- The site is canonicalised with the Public Suffix List.
- Without `-l`, the length is the one of the vault entry, otherwise the default setting (factory
  values: 20 characters, all sets; bounds 4 to 40, at least one set).
- An explicit option always wins, for the current command, over the vault entry and the defaults.
- `--algo 1` finds a password set before v2, without going through the vault.
- Default settings: `settings.json`, session: `session.json`, vault: `vault.json`, in
  `~/.config/thecode/` (or `$XDG_CONFIG_HOME/thecode/`).
- `--register` creates an account on the free plan; `--code` applies a code (full or lifetime plan).
- `--sync` pulls, merges then pushes the vault, then the default settings. The most recent change of
  the settings wins. The default endpoint is `https://thecode-api.julsql.fr`.
- The export is encrypted with the master key: the apps, the extension and the website can read it.

```bash
thecode --save-defaults -l 16 --no-symbols   # remember 16 characters, without symbols
thecode --save-defaults --symbols            # re-enable symbols, keep the rest
thecode --defaults                           # show the current settings
```
