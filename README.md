<p align="center">
  <img src=".github/images/decklink-logo.png" alt="DeckLink" width="160" />
</p>

<h1 align="center">DeckLink</h1>

<p align="center">
  <strong>The 100% free, open-source control surface for Windows PCs, phones, and older Android tablets.</strong><br />
  Built by <a href="https://github.com/Yeek-Ltd">Yeek Ltd</a>.
</p>

<p align="center">
  <a href="https://github.com/Yeek-Ltd/DeckLink/releases"><img src="https://img.shields.io/github/v/release/Yeek-Ltd/DeckLink?color=2A63EB" alt="Release" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-6E31F4" alt="Apache-2.0 License" /></a>
  <img src="https://img.shields.io/badge/platforms-Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-1D202A" alt="Platforms" />
</p>

---

**DeckLink** turns any Android phone, older Android tablet, iOS device, or browser on your network into a customizable Stream Deck-style macro pad. Create profiles and folders filled with action buttons, sliders, dials, gauges, media controls, clocks, automations, and community plugins.

## Ecosystem by [Yeek Ltd](https://github.com/Yeek-Ltd)

| Repository | Purpose |
| --- | --- |
| [**Yeek-Ltd/DeckLink**](https://github.com/Yeek-Ltd/DeckLink) | Desktop Host (.NET 10), Configuration UI (Angular), Web Client, and native Tauri v2 installer *(this repo)* |
| [**Yeek-Ltd/DeckLink-Mobile**](https://github.com/Yeek-Ltd/DeckLink-Mobile) | Free, open-source Flutter mobile & older-tablet companion app (Android 5.0+ / API 21+, QR pairing, LAN auto-discovery) |
| [**Yeek-Ltd/DeckLink-Store-Registry**](https://github.com/Yeek-Ltd/DeckLink-Store-Registry) | Plugin & Icon Pack Store Registry (41+ plugins, 6 icon packs) and DeckLink announcements feed |
| [**Yeek-Ltd/DeckLink-Plugin-Template**](https://github.com/Yeek-Ltd/DeckLink-Plugin-Template) | Starter template for building out-of-process DeckLink plugins |
| [**Yeek-Ltd/DeckLink-Sample-Plugins**](https://github.com/Yeek-Ltd/DeckLink-Sample-Plugins) | Worked example plugins (Weather, Music Player, REST API, Virtual Profile) |

## Key Features

- **100% Free & Open Source** — Both the desktop host and the native Android mobile/tablet companion app are completely free and open source.
- **Full Plugin Store Compatibility** — Connects to [Yeek-Ltd/DeckLink-Store-Registry](https://github.com/Yeek-Ltd/DeckLink-Store-Registry) with multi-anchor signature verification so all 41+ Macro Deck 3 plugins and custom DeckLink plugins install seamlessly.
- **QR Code, 6-Digit Code & LAN Auto-Discovery** — Click the Wi-Fi icon in the top-right corner of DeckLink Desktop to pair your phone or tablet in seconds.
- **Custom Store & Announcements Overrides:**
  - `DECKLINK_STORE_REGISTRY_URL` — Point at any custom HTTPS or local loopback Store Registry.
  - `DECKLINK_STORE_ALLOW_UNSIGNED` — Set to `1` (default) to accept custom/unsigned registries (SHA-256 file hashes are still verified) or `0` to require signatures.
  - `DECKLINK_STORE_ROOT_KEY` — Optional base64 Ed25519 root public key trusted alongside upstream Store plugins.
  - `DECKLINK_ANNOUNCEMENTS_URL` — Defaults to `https://raw.githubusercontent.com/Yeek-Ltd/DeckLink-Store-Registry/main/announcements/latest.json`.

## Building from Source

### Requirements
- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- [Node.js 22+](https://nodejs.org/)
- [Rust & Cargo](https://rustup.rs/) (for the native Tauri v2 desktop app & Windows NSIS installer)

### Build Host & UI
```bash
# 1. Build UI runtime, web client, and Angular desktop UI
cd ui/runtime && npm ci && npm run build
cd ../web-client && npm ci && npm run build
cd ../angular && npm ci && npm run build:prod

# 2. Build .NET 10 host
cd ../..
dotnet build host/src/MacroDeckHost/MacroDeckHost.csproj -c Release -warnaserror
```

## License & Attribution

DeckLink is licensed under the **Apache License 2.0** (see [LICENSE](LICENSE), [NOTICE](NOTICE), and [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES)).
DeckLink is built upon the open-source **Macro Deck 3** architecture and remains 100% protocol- and SDK-compatible with its plugin ecosystem.
