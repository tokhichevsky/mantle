# ![Logo](/public/icons/favicon-github.svg) Mantle

[На русском](README_RU.md)

**Smart Redirect Manager for Browsers**

*Rewrite URLs on the fly, replace static assets, and control requests with incredible flexibility.*

## ✨ Features

* **Static asset replacement** — swap CSS, JS, and images on the fly
* **Regular expressions** — powerful patterns for precise URL interception
* **Wildcards** — simple wildcard rules for quick setup
* **Rule groups** — organize rules into logical groups

## 🚀 Quick Start

### Installation

1. **Build**

   ```bash
   npm run build:chrome
   ```

2. **Install in the browser**

   **Chrome**: Open `chrome://extensions/`, enable **Developer Mode**, click **Load unpacked**, and select the `dist` folder.

## 🌐 Supported Browsers

| Browser | Version | Manifest | Status            |
| ------- | ------- | -------- | ----------------- |
| Chrome  | 88+     | V3       | ✅ Full support    |
| Firefox | 91+     | V2       | 🟨 In development |
| Edge    | 88+     | V3       | ✅ Full support    |
| Opera   | 74+     | V3       | ✅ Full support    |

## ℹ️ Useful Groups

1. **CSP Bypass** — [Configuration](examples/Bypassing-CSP.json)
