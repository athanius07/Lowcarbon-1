# Low‑carbon Harvester

This folder contains modular **OEM fetchers** and a nightly job that builds a single `rows.json` with low/zero‑emission machines.

## Usage (local)

```bash
npm install
npm run harvest
NETLIFY_REFRESH_URL=https://<yoursite>/.netlify/functions/lcrefresh HARVEST_SECRET=<secret> npm run post:netlify
```

`HARVEST_SECRET` must match the `HARVEST_SECRET` environment variable configured in Netlify (see app function `lcrefresh.js`).

## Add an OEM

Create `harvester/sources/<oem>.js` exporting `async function fetchXxx(){ return [ rows... ]; }` where rows match the schema used by the app:

- Power use
- OEM name
- Country of origin
- Vehicle type
- Model
- Class (t)
- Engine power
- Blade size (grader)
- Bucket size (exc/loader)
- Year of release
- Status
- Link
- Link date (YYYY-MM-DD)

Leave unknown fields **blank**. Mark unreleased machines as `Status: Under development (Prototype)`.
