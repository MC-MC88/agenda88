# Changelog

All notable changes to agenda88 are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] — 2026-01-15

### Added
- Full PWA support: installable on Android, iOS and Windows.
- Service worker with offline cache.
- `manifest.json` with install shortcuts.
- Animated preloader on startup.
- Full-text search across all events.
- Settings modal with **Export JSON**, **Import JSON** and **Clear all data**.
- Per-event **time** and **color** (five palette options).
- Toast notifications for user feedback.
- Keyboard shortcuts (`←`, `→`, `t`, `/`, `n`, `Esc`).
- Swipe navigation between months on mobile.
- Install banner and install button.
- Accessibility improvements: ARIA labels, focus styles, reduced-motion support.
- Modular file structure: CSS and JS split across dedicated modules.
- SVG logo, icon and favicon.

### Changed
- Rewritten from a single HTML file into a maintainable multi-file project.
- Redesigned UI: better spacing, layered shadows, refined typography, cleaner hover states.
- Ten themes refreshed with tuned palettes and gradients.
- Event dates now use the `YYYY-MM-DD` format.
- Background now uses a themed gradient so it works fully offline.

### Fixed
- Theme transitions now apply uniformly across all components.
- Modal scrolling on small screens.
- Touch double-tap issues on Android.
- `theme-color` meta tag now updates with the theme.

### Removed
- External background image dependency (Picsum) in favor of offline-safe gradients.

## [1.0.0] — 2025-06-01

### Added
- Initial release: single-file calendar with ten themes, local events and random backgrounds.
