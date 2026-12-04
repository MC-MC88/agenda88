<div align="center">
  <img src="assets/logo.svg" alt="agenda88 logo" width="260" />
  <h1>agenda88 — MC88</h1>
  <p><strong>A simple, beautiful calendar with ten themes and local events.</strong></p>
  <p>Install it as a PWA on Android, iOS and Windows. Works offline. Saves everything locally.</p>

  <p>
    <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square"></a>
    <a href="manifest.json"><img alt="PWA" src="https://img.shields.io/badge/PWA-Ready-5A0FC8?style=flat-square&logo=pwa&logoColor=white"></a>
    <a href="sw.js"><img alt="Offline" src="https://img.shields.io/badge/Offline-Ready-success?style=flat-square"></a>
    <img alt="Platforms" src="https://img.shields.io/badge/Platform-Android%20%7C%20iOS%20%7C%20Windows-blue?style=flat-square">
    <a href="CHANGELOG.md"><img alt="Version" src="https://img.shields.io/badge/version-2.0.0-orange?style=flat-square"></a>
  </p>

  <p>
    <a href="https://github.com/MC-MC88"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-MC--MC88-181717?style=flat-square&logo=github&logoColor=white"></a>
    <a href="https://MC-MC88.github.io/MC88/"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-MC88-black?style=flat-square&logo=github&logoColor=white"></a>
    <a href="mailto:mohamed005cheikh@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-mohamed005cheikh@gmail.com-d14836?style=flat-square&logo=gmail&logoColor=white"></a>
    <a href="https://wa.me/22230726475"><img alt="WhatsApp" src="https://img.shields.io/badge/WhatsApp-+222_30_72_64_75-25D366?style=flat-square&logo=whatsapp&logoColor=white"></a>
  </p>

  <p>
    <a href="https://github.com/MC-MC88/agenda88/stargazers"><img alt="Stars" src="https://img.shields.io/github/stars/MC-MC88/agenda88?style=flat-square&color=f39c12"></a>
    <a href="https://github.com/MC-MC88/agenda88/network/members"><img alt="Forks" src="https://img.shields.io/github/forks/MC-MC88/agenda88?style=flat-square&color=3498db"></a>
    <a href="https://github.com/MC-MC88/agenda88/issues"><img alt="Issues" src="https://img.shields.io/github/issues/MC-MC88/agenda88?style=flat-square"></a>
  </p>
</div>

---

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

---

## 🚀 Quick start

### Option 1 — Use it online
Open **https://MC-MC88.github.io/agenda88/** (GitHub Pages).

### Option 2 — Run locally
Any static server works:

```bash
git clone https://github.com/MC-MC88/agenda88.git
cd agenda88
python3 -m http.server 8080
# then open http://localhost:8080
A local server is required for the Service Worker and PWA install prompt to work (file:// will not register a service worker).
📱 Install as an app

Android (Chrome / Edge)

1. Open the site.
2. Tap Install when the banner appears — or use the browser menu → Install app.

iOS (Safari)

1. Open the site in Safari.
2. Tap the Share button → Add to Home Screen.

Windows (Chrome / Edge)

1. Open the site.
2. Click the install icon in the address bar — or the in-app Install banner.

---

⌨️ Keyboard shortcuts
Key Action
← / → Previous / next month
t Cycle themes
/ Open search
n New event on today
Esc Close any dialog

🗂 Project structure
agenda88/
├── index.html
├── manifest.json
├── sw.js
├── icon-generator.html
├── assets/
│   ├── logo.svg
│   ├── icon.svg
│   └── favicon.svg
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
The code is intentionally split across modules so that each file has one job and the app remains easy to audit and extend.

---

🎨 Generate PNG icons

All major stores want PNG icons. Open icon-generator.html in a browser, download the sizes you need, and place them under assets/icons/ (then update manifest.json).

---

🤝 Contributing

Contributions are welcome. Please read CONTRIBUTING.md and CODE_OF_CONDUCT.md before opening a pull request.

---

🔒 Security

If you find a vulnerability, please read SECURITY.md — do not open a public issue.

---

📄 License

Released under the MIT License — see LICENSE.

---

👤 Author

Mohamed Cheikh — MC88

· GitHub: @MC-MC88
· Portfolio: MC-MC88.github.io/MC88
· Email: mohamed005cheikh@gmail.com
· WhatsApp: +222 30 72 64 75

<div align="center">

Made with care. © 2026 Mohamed Cheikh — MC88.

</div>
```
