# AVERY-SERVICE-TRACK-CMS

Frontend CMS for AVERY Service Track.

Tech stack
- React + Vite + TypeScript
- Tailwind CSS for styles

What this scaffold contains
- Vite configuration and scripts to run dev/build/preview
- Tailwind + PostCSS config
- Simple App and an API helper (`src/lib/api.ts`) which reads `VITE_API_URL` from environment
- `vercel.json` and CI skeleton for GitHub Actions

Run locally

1. Install
```bash
cd AVERY-SERVICE-TRACK-CMS
npm install
```

2. Dev
```bash
npm run dev
```

3. Build
```bash
npm run build
npm run preview
```

Environment
- Create `.env` with:
```
VITE_API_URL=http://localhost:3001
```

Deploy to Vercel
- Build command: `npm run build`
- Output directory: `dist`
- Add environment variable `VITE_API_URL` in Vercel UI

Next steps
- Add router and protected routes
- Implement real CMS pages: Units, Services, Notifications
- Wire authentication (use backend `/auth` or Supabase client directly)
# AVERY-SERVICE-TRACK-CMS
AVERY SERVICE TRACK CMS
