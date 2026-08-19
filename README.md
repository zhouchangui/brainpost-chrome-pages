# BrainPost Chrome Pages

Public information pages for the **BrainPost.me Capture** Chrome extension.

This repository contains only the product overview, privacy policy, and support-site source. It does **not** contain the Chrome extension package or source code.

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
npm run build
node --test tests/rendered-html.test.mjs
```

## Support

Use [GitHub Issues](https://github.com/zhouchangui/brainpost-chrome-pages/issues) for public support requests. Never include Identity Tokens, private note content, or other credentials.
