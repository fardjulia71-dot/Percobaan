# LeadGen Maps — Web

React + TypeScript + Vite web app mirroring the Android app. Calls the
Google **Places API (New)** Text Search endpoint and exports results to CSV.

## Getting started

```bash
cd web
npm install
cp .env.example .env.local   # then edit and paste your API key
npm run dev
```

The dev server runs on http://localhost:5173.

## API key options

Two ways to provide the Google Places API key:

1. **Environment variable** (preferred for your own use):
   set `VITE_PLACES_API_KEY` in `.env.local`.
2. **In-app input**: if no env var is set, a password field is shown on
   the page and the key is saved to `localStorage`.

> **Security:** Vite inlines `VITE_*` variables into the browser bundle,
> so the key is visible to anyone loading the site. Always restrict the
> key by HTTP referrer in Google Cloud Console. For a public production
> app, proxy the request through your own backend.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — type-check + production build to `dist/`
- `npm run preview` — serve the built app locally
- `npm run typecheck` — TS-only check

## Structure

```
web/src/
├── api/placesApi.ts       -- fetch wrapper for Places API (New)
├── components/            -- SearchForm, ResultList, ResultItem
├── utils/csv.ts           -- CSV serialization + browser download
├── types.ts               -- PlaceResult + API DTOs
├── App.tsx                -- top-level state + wiring
├── App.css
└── main.tsx
```
