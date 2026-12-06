# ExamDock for Android

The static landing and download page for the ExamDock Android app at [app.examdock.in](https://app.examdock.in/).

- `index.html`, `style.css`, and `script.js` contain the landing page.
- `release.json` holds the version, release date, links, Android minimum, and release notes.
- `play/` and the other redirect folders open Google Play. `CNAME` sets the custom domain.

Edit `release.json` for new releases. Keep the HTML fallback in sync when revising the fallback copy.

Preview locally with `python -m http.server 8000`. GitHub Actions deploys pushes to `main` automatically. The workflow can also be run manually on `main`.
