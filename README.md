# Low‑carbon Equipment — Full Stack (App + Harvester)

This monorepo contains:

- `/app` — Netlify site & functions (UI, CSV, cached via **Netlify Blobs**)
- `/harvester` — Node job that fetches OEM portfolios and posts a merged dataset to the app

## Deploy the App (Netlify)
1. Create a Netlify site from `/app`.
2. In Netlify → Site → **Environment variables**, set:
   - `HARVEST_SECRET` = a long random string (used to authorize POSTs to `lcrefresh`).
3. (Optional) Keep the weekly cron in `app/netlify.toml` to warm the cache.

## Configure Harvester (GitHub)
1. Create a GitHub repo and push this monorepo.
2. In **GitHub → Settings → Secrets → Actions** add:
   - `NETLIFY_REFRESH_URL` = `https://<your-site>.netlify.app/.netlify/functions/lcrefresh`
   - `HARVEST_SECRET` = the **same** value you set in Netlify.
3. The **nightly workflow** (`.github/workflows/harvest.yml`) will fetch OEM data, build `rows.json`, and POST it to your Netlify function.

## Local test
```bash
npm install
npm run harvest
NETLIFY_REFRESH_URL=https://<your-site>.netlify.app/.netlify/functions/lcrefresh HARVEST_SECRET=<secret> npm run post:netlify
```

## Add/expand OEM connectors
- Start with SANY, LiuGong, XCMG (already included as examples), then add Caterpillar, Komatsu, Liebherr, Sandvik, Epiroc, Normet, etc.
- Prefer OEM press/spec pages for canonical links; supplement with reputable trade outlets when needed.
- Include prototypes; leave unknown specs blank.
