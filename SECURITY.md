# Security Policy

## Supported versions

| Version | Supported          |
|---------|--------------------|
| 2.x     | ✅ Yes             |
| 1.x     | ❌ No              |

## Reporting a vulnerability

**Please do not open a public issue for security vulnerabilities.**

Send a private report to **mohamed005cheikh@gmail.com** with:

- A description of the vulnerability.
- Steps to reproduce.
- Any proof-of-concept code or screenshot.
- The browser and OS you tested on.

You can expect an acknowledgment within 72 hours. A fix will be prepared as quickly as possible, and a coordinated disclosure will be scheduled with you.

## Scope

agenda88 is a purely client-side application. It:

- Stores data only in the browser's `localStorage`.
- Sends no data to any server.
- Uses a Service Worker to cache assets.
- Loads Google Fonts from `fonts.googleapis.com`.

Potential concerns worth reporting:

- Cross-site scripting (XSS) vectors in user-supplied event content.
- Service Worker cache poisoning.
- Manifest or install-prompt abuse.
- Privacy leaks through third-party fonts.

## Out of scope

- Attacks that require physical access to an unlocked device.
- Attacks requiring the user to disable browser security.
- Data loss caused by the user clearing browser storage.
