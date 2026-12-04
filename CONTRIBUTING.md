# Contributing to agenda88

Thank you for your interest in improving agenda88. This document explains how to propose changes.

## Code of Conduct

By participating, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## How can I contribute?

- Report bugs.
- Suggest features.
- Improve documentation.
- Submit a pull request with a fix or new feature.
- Translate the interface.

## Reporting bugs

Open an issue using the **Bug report** template. Include:

- A short, descriptive title.
- Steps to reproduce.
- Expected behavior.
- Actual behavior.
- Browser and OS.
- Screenshots if relevant.

## Suggesting features

Open an issue using the **Feature request** template. Explain:

- The problem you are trying to solve.
- The feature you would like.
- Any alternative you considered.

## Pull requests

1. Fork the repository.
2. Create a branch: `git checkout -b feat/my-feature` or `git checkout -b fix/my-fix`.
3. Make your changes.
4. Test locally on Chrome, Firefox, Safari and a mobile device.
5. Commit using a clear message (see below).
6. Push your branch and open a Pull Request.

### Commit messages

Use short, imperative, present-tense messages:
feat: add yearly view
fix: correct month overflow on January
docs: update keyboard shortcuts
style: polish neon theme shadows
refactor: split calendar rendering
### Code style

- Plain HTML, CSS and vanilla JavaScript.
- No build step, no bundler.
- Two-space indentation.
- No comments in code — the code should read clearly on its own.
- No external JS dependencies.
- Keep the app offline-first.
- Test every theme after visual changes.

## Tests

agenda88 does not ship an automated test suite, but every change should be verified manually:

- Calendar renders correctly for all months.
- Events can be created, edited (re-created), deleted and searched.
- Theme switch persists across reloads.
- Export and import round-trip without data loss.
- PWA installs on at least one platform.
- Offline mode works after first load.

## License

By submitting a pull request, you agree that your contribution is licensed under the same MIT License.
