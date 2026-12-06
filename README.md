<div align="center">
  <img src="public/favicon.png" width="80" height="80" alt="ExamDock app icon">
  <h1>ExamDock for Android</h1>
  <p>Past papers, study notes, and BGSBU results.</p>
  <p>
    <a href="https://app.examdock.in/">App website</a> ·
    <a href="https://play.google.com/store/apps/details?id=com.examdock.app">Google Play</a> ·
    <a href="https://examdock.in/">ExamDock portal</a>
  </p>
  <a href="https://github.com/zer0k7/app.examdock.in/actions/workflows/deploy.yml">
    <img src="https://github.com/zer0k7/app.examdock.in/actions/workflows/deploy.yml/badge.svg" alt="GitHub Pages deployment">
  </a>
  <img src="https://img.shields.io/badge/Android-3.0.0-185BDA" alt="Android release 3.0.0">
</div>

## About

This is the download site for ExamDock for Android. It covers what's new in the app, how to install it, and where to get support. Share [app.examdock.in/play](https://app.examdock.in/play) to send classmates directly to Google Play.

## Run locally

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/`.

## Deployment

The [Pages workflow](.github/workflows/deploy.yml) builds and publishes changes pushed to `main`. The repository uses **GitHub Actions** as its Pages source and **app.examdock.in** as its custom domain.
