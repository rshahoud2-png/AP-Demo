# PayFlow AI — Production-Ready Vite + React AP Dashboard Demo

PayFlow AI is a frontend-only accounts payable automation concept dashboard built with Vite, React, Tailwind CSS, Recharts, and Lucide icons.

## Included in this repository
- ✅ Vite + React app scaffold
- ✅ Tailwind CSS config
- ✅ Recharts and Lucide React integration
- ✅ Enterprise-style AP dashboard UI
- ✅ Mock AP data (invoices, vendors, approvers, PO matching)
- ✅ Vercel-ready config (`vercel.json`)

## Required files (present)
- `package.json`
- `index.html`
- `src/main.jsx`
- `src/App.jsx`

## Run locally
```bash
npm install
npm run dev
```
Open: `http://localhost:5173/`

## Build
```bash
npm run build
npm run preview
```

## Vercel Deployment (Zero additional setup)
This repository is preconfigured for Vercel:
- Framework Preset: `Vite`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`

These values are included in `vercel.json`, so default import + deploy should work.

### Deploy steps
1. Push this repository to GitHub.
2. Import it into Vercel.
3. Click Deploy.

The app serves from root route `/` via Vite `base: '/'`.

## Notes
- Frontend only (no backend yet)
- No authentication yet
- No payment processing
- No real accounting integrations
- All data is mock data for demos
