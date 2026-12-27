# Gold Sentiment V1 — PWA prototype

This is a mobile-first installable web app shell for Android. It is a UI prototype only:
- Dashboard for XAUUSD
- Ten macro / market factors
- News section placeholder
- History section placeholder
- PWA manifest and service worker

No live market feeds, news APIs, scoring engine, backend, or predictive probabilities are implemented yet.

## Deploy for testing
Upload all files in this folder to the root of a GitHub repository. Enable GitHub Pages from `Settings > Pages > Deploy from a branch`, select `main` and `/(root)`. The site must be served over HTTPS to be installable as a PWA.

## Install on Android
Open the published HTTPS site in Chrome, then use the browser menu and choose `Install app` or `Add to Home screen` (wording varies).

## Important
Do not add API keys or secrets to this frontend or to a public repository. A backend service will be required for API integrations and protected credentials.
