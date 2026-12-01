# wdio-multiremote-bstack

WebdriverIO **multiremote** + **Cucumber** example running on **BrowserStack**. A single scenario drives two independent browser sessions (Firefox and Chrome) against the [BrowserStack demo store](https://www.bstackdemo.com/):

1. Open the store in Firefox and add the first product to the cart.
2. Switch to Chrome, sort products by lowest price, then close Chrome.
3. Confirm the Firefox session is unchanged (same session id, same URL, cart still has 1 item).
4. Proceed to checkout in Firefox, land on the sign-in page, and close Firefox.

## Prerequisites

- Node.js 18+ and npm
- A BrowserStack account (Automate) with a username and access key

## Setup

```bash
npm install
export BROWSERSTACK_USERNAME="<your username>"
export BROWSERSTACK_ACCESS_KEY="<your access key>"
```

Credentials are read from the environment (`wdio.conf.js`). Never commit them; `.env` is git-ignored.

## Run the tests

```bash
npm test
```

This runs `wdio run wdio.conf.js`. Results appear in the terminal (spec reporter) and on the BrowserStack Automate dashboard under project **WDIO Multiremote**, build **multiremote-firefox-chrome**.

## Project structure

```
.
├── wdio.conf.js                      # Multiremote capabilities, BrowserStack service, Cucumber options
├── features/
│   ├── multiremote.feature           # Gherkin scenario
│   └── step-definitions/steps.js     # Step implementations (chai assertions)
├── logs/                             # Run logs (git-ignored)
└── package.json
```

## Configuration notes

- Capabilities are keyed by name (`firefoxBrowser`, `chromeBrowser`); steps pick a session with `browser.getInstance(name)`.
- Both browsers run on Windows 11, latest versions.
- `browserstackLocal` is disabled since the demo store is public.
- `maxInstances: 1`; Cucumber step timeout is 180 s.
