# Deploy Brand Marketers on Render

On a **Static Site**, `npm run build` now writes **`public/api/health`** and **`public/api/portfolio`** into `dist/`, so `/api/health` and `/api/portfolio` return JSON without Node.

For **MongoDB-backed** API and dynamic updates, use a **Web Service** with **`npm start`** instead (see below).

## Quick check

| URL | Should return |
|-----|----------------|
| https://brand-marketers.onrender.com/api/health | `{"ok":true}` |
| https://brand-marketers.onrender.com/api/portfolio | JSON portfolio data |

If those return **404**, the Node/Express server is not running on Render. The site still **shows portfolio content** (bundled fallback), but `/api/*` will not work until you switch to a Web Service below.

## Fix on Render (dashboard)

1. Open [Render Dashboard](https://dashboard.render.com/) → your **brand-marketers** service.
2. **Settings → General**
   - **Service type:** must be **Web Service** (not Static Site).
   - **Connected repo:** `Aarthy63/-BRAND-MARKETERS`, branch **main**.
3. **Build & deploy**
   - **Build command:** `npm run render-build` (or at minimum `npm run build` — **not** `vite build` alone)
   - **Start command:** `npm start`
   - **Publish directory:** leave **empty** (do not set `dist` — that turns it into static-only hosting).
4. **Environment** (optional)
   - `MONGODB_URI` — if unset, the API uses built-in seed data (site still works).
   - `SITE_URL` = `https://brand-marketers.onrender.com`
5. **Manual Deploy → Deploy latest commit**.

## Local production test (before/after deploy)

```bash
npm run render-build
npm start
```

Open http://127.0.0.1:3000/api/health — you should see `{"ok":true}`.

## Why `git status` shows nothing

That means your changes are **already committed and pushed**. Render will not update until you **redeploy** with the Web Service settings above.