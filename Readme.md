<div align="center">
  <img src="assets/banner.svg" alt="agenda88 banner" width="100%" />
  
  <p>
    <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg?style=for-the-badge"></a>
    <a href="manifest.json"><img alt="PWA" src="https://img.shields.io/badge/PWA-Ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white"></a>
    <a href="sw.js"><img alt="Offline" src="https://img.shields.io/badge/Offline-Ready-success?style=for-the-badge"></a>
    <img alt="Platforms" src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS%20%7C%20Windows-blue?style=for-the-badge">
    <a href="CHANGELOG.md"><img alt="Version" src="https://img.shields.io/badge/version-2.0.0-orange?style=for-the-badge"></a>
  </p>
  
  <p>
    <a href="https://github.com/MC-MC88"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-MC--MC88-181717?style=flat-square&logo=github&logoColor=white"></a>
    <a href="https://MC-MC88.github.io/MC88/"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-MC88-black?style=flat-square&logo=github&logoColor=white"></a>
    <a href="mailto:mohamed005cheikh@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-mohamed005cheikh@gmail.com-d14836?style=flat-square&logo=gmail&logoColor=white"></a>
    <a href="https://wa.me/22230726475"><img alt="WhatsApp" src="https://img.shields.io/badge/WhatsApp-+222_30_72_64_75-25D366?style=flat-square&logo=whatsapp&logoColor=white"></a>
  </p>

  <img src="assets/divider.svg" alt="divider" width="100%" />
  
  <br />
  
  <a href="https://MC-MC88.github.io/agenda88/"><img src="https://img.shields.io/badge/OPEN_THE_APP-🌍-e67e22?style=for-the-badge" alt="Live Demo"></a>
</div>

<br />

## ✨ Features

- **Monthly calendar** with smooth navigation and swipe support on mobile.
- **Ten visual themes** — Cream, Midnight, Sepia, Ocean, Forest, Sunset, Lavender, Mono, Blossom, Neon.
- **Events with title, time, description and color.** Five accent colors per event.
- **Today highlighted** with a subtle pulse that adapts to every theme.
- **Random background** (soft, themed gradient — no network needed).
- **Full-text search** across every event, at any date.
- **Export / Import** of all data as JSON — you own your data.
- **LocalStorage persistence** — nothing leaves your device.
- **Installable PWA** on Android, iOS and Windows.
- **Works offline** thanks to a service worker cache.
- **Keyboard shortcuts** for power users.
- **Toast notifications** and an animated preloader.
- **Responsive** from 320 px phones up to desktops.
- **Accessibility** — semantic markup, ARIA labels, focus states, reduced-motion support.

<div align="center">
  <img src="assets/divider.svg" alt="divider" width="100%" />
</div>

## 🚀 Quick start

### Option 1 — Use it online
Open **https://MC-MC88.github.io/agenda88/** (GitHub Pages).

### Option 2 — Run locally
Any static server works:

```bash
git clone https://github.com/MC-MC88/agenda88.git
cd agenda88
python3 -m http.server 8080
```

A local server is required for the Service Worker and PWA install prompt to work (file:// will not register a service worker).

<div align="center">
  <img src="assets/divider.svg" alt="divider" width="100%" />
</div>

📱 Install as an app

Android (Chrome / Edge)

1. Open the site.
2. Tap the Install App button in the header — or use the browser menu → Install app.

iOS (Safari)

1. Open the site in Safari.
2. Tap the Share button → Add to Home Screen.

Windows (Chrome / Edge)

1. Open the site.
2. Click the Install App button in the header — or click the install icon in the address bar.

<div align="center">
  <img src="assets/divider.svg" alt="divider" width="100%" />
</div>

⌨️ Keyboard shortcuts

Key Action
← / → Previous / next month
t Cycle themes
/ Open search
n New event on today
Esc Close any dialog

<div align="center">
  <img src="assets/divider.svg" alt="divider" width="100%" />
</div>

🗂 Project structure

```text
agenda88/
├── index.html
├── manifest.json
├── sw.js
├── icon-generator.html
├── assets/
│   ├── logo.svg
│   ├── icon.svg
│   ├── favicon.svg
│   ├── banner.svg
│   └── divider.svg
├── css/
│   ├── base.css
│   ├── themes.css
│   ├── layout.css
│   └── animations.css
└── js/
    ├── storage.js
    ├── state.js
    ├── toast.js
    ├── themes.js
    ├── calendar.js
    ├── events.js
    ├── search.js
    ├── pwa.js
    └── app.js
```

<div align="center">
  <img src="assets/divider.svg" alt="divider" width="100%" />
</div>

📄 License

Released under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License.

<div align="center">
  <img src="assets/divider.svg" alt="divider" width="100%" />
</div>

👤 Author

Mohamed Cheikh — MC88

<div align="center">
  <a href="https://github.com/MC-MC88"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-MC--MC88-181717?style=for-the-badge&logo=github&logoColor=white"></a>
  <a href="https://MC-MC88.github.io/MC88/"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-MC88-222222?style=for-the-badge&logo=github&logoColor=white"></a>
  <a href="mailto:mohamed005cheikh@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-mohamed005cheikh@gmail.com-d14836?style=for-the-badge&logo=gmail&logoColor=white"></a>
  <a href="https://wa.me/22230726475"><img alt="WhatsApp" src="https://img.shields.io/badge/WhatsApp-+222_30_72_64_75-25D366?style=for-the-badge&logo=whatsapp&logoColor=white"></a>
</div>

<br />

<div align="center">
  <strong>Made with care. © 2026 Mohamed Cheikh — MC88.</strong>
</div>
```
