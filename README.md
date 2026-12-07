# Cosmic Launch Countdown

A minimal, accessible launch landing page that displays a live countdown to a configured launch date and includes a simple client-side email capture. The project is optimized for fast local development with Vite and is easy to deploy as a static site.

## Domain

Click here <a href="https://sondosalkhawaja.github.io/cosmic-launch-countdown/">StellarScape</a> to see the full project.

## What this repo contains

- A single-page static site (HTML/CSS/JS) that shows a countdown timer (days, hours, minutes, seconds).
- A lightweight email capture form (client-side only) that demonstrates a UI flow for subscribing.
- Optional TypeScript / React entry points exist as placeholders for future conversion.

## Why this is useful

This repo is a good starting point for: a product pre-launch page, a simple event countdown, or a small static marketing landing page. It's intentionally small, framework-agnostic, and easy to customize.

## Features

- Live countdown (updates every second)
- Responsive layout and accessible HTML structure
- Minimal, dependency-free JavaScript for easy editing
- Vite-powered dev server and build pipeline for fast iteration

## Tech stack

- HTML, CSS, JavaScript
- Vite (dev server, build, preview)

## Quick start

Prerequisites: Node.js (LTS) and npm

1. Install dependencies

```powershell
npm install
```

2. Start development server (hot reload)

```powershell
npm run dev
```

3. Build production bundle

```powershell
npm run build
```

4. Preview the production build locally

```powershell
npm run preview
```

## Configuration

- Set the launch date: open <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/script.js" target="_blank">script.js</a> and edit the `LAUNCH_DATE` constant near the top. Use an ISO 8601 string (UTC recommended), for example:

```js
const LAUNCH_DATE = new Date('2025-12-31T00:00:00Z');
```

- Email capture: By default the form is handled client-side and does not persist data. To store subscribers, integrate the form with a backend endpoint or third-party service (Netlify Forms, Formspree, Postmark, etc.). Update <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/script.js" target="_blank">script.js</a> accordingly.

## Project structure (key files)

- <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/index.html" target="_blank">index.html</a> — main HTML entry
- <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/style.css" target="_blank">style.css</a> — styles
- <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/script.js" target="_blank">script.js</a> — countdown logic and form handling (edit `LAUNCH_DATE` as preferred)
- <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/package.json" target="_blank">package.json</a> — scripts: `dev`, `build`, `preview`
- <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/vite.config.ts" target="_blank">vite.config.ts</a> — Vite configuration (dev server, aliases, env defines)
- <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/tsconfig.json" target="_blank">tsconfig.json</a> — TypeScript/editor configuration (optional)
- <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/metadata.json" target="_blank">metadata.json</a> — small project metadata file
- <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/LICENSE" target="_blank">LICENSE</a> — license for the project
- <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/favicon" target="_blank">favicon/</a> — favicon assets

## Development notes

- The repo includes <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/vite.config.ts" target="_blank">vite.config.ts</a> and <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/tsconfig.json" target="_blank">tsconfig.json</a> if you later want to migrate parts of the site to TypeScript or React. For the current static site those files are optional unless you rely on the alias or environment defines they set.
- The <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/tree/main/favicon" target="_blank">favicon/</a>> folder contains a small telescope icon used as the site favicon.

## Deployment

After `npm run build`, the `dist/` folder contains production-ready static assets which you can upload to any static host (GitHub Pages, Netlify, Vercel, S3, etc.).

## Contributing / Next steps

- Wire the email form to a persistence backend.
- Replace the static UI with a React/TypeScript implementation (placeholders `index.tsx` and `App.tsx` are included).
- Add automated tests or accessibility audits.

## License

This project is provided as-is. Check the <a href="https://github.com/sondosalkhawaja/cosmic-launch-countdown/blob/main/LICENSE" target="_blank">LICENSE</a> file for details.

---

Created by <a href="https://github.com/sondosalkhawaja" target="_blank" rel="noopener noreferrer">Sondos Alkawaja</a>
