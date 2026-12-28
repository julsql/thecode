# TheCode browser extension

Manifest V3 extension of [TheCode](../../README.md) that computes and fills your site passwords in
Chrome, Edge, Brave and Firefox desktop.

> [Chrome / Edge / Brave](https://chromewebstore.google.com/detail/thecode/jeknefpalcipdlnbeboefonmnlejepen)
> · [Firefox](https://addons.mozilla.org/fr/firefox/addon/thecode/)

## Features

- Detects password fields and offers the password in an in-page menu
- Master key kept in memory only (`storage.session`), erased when the browser closes
- Local vault, transfer by QR code or file, optional encrypted sync
- Without an account, contacts no server

## Getting started

### Prerequisites

`make`, `rsync`, `zip` and Python 3 to package; Node.js and npm for the tests.

### Installation

From the repository root:

```sh
make pack-extension   # dist/extension/chrome and dist/extension/firefox, plus zips
```

### Run

- Chrome, Edge, Brave: `chrome://extensions`, enable Developer mode, Load unpacked,
  `dist/extension/chrome`
- Firefox: `about:debugging#/runtime/this-firefox`, Load Temporary Add-on,
  `dist/extension/firefox/manifest.json`

## Usage

Open the popup and enter your master key, then use the menu on password fields.

Permissions: `storage` (vault, session), `activeTab` (current site), `identity` (optional Google
sign-in), `<all_urls>` (find password fields; nothing from the page is sent). Store answers:
`docs/store-privacy.md`; [privacy policy](https://thecode.julsql.fr/en/privacy).

More: [docs/extension.md](../../docs/extension.md).

## Tests

```sh
cd js-test && npm ci && npm test
```

From the repository root: `make test-conformance`, and [end-to-end tests](../../e2e/README.md).

## License

[Apache 2.0](LICENSE).
