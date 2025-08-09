
# Rewards Social App — Demo + Clickable Prototype

This is a minimal Next.js project that auto-plays a short demo, then lets users click around.

## Deploy on Vercel (no Git required)

1. **Unzip** this folder somewhere on your computer.
2. Go to **https://vercel.com/new** (sign in).
3. If you see **“Drop your project folder here”**, drag the unzipped folder in and click **Deploy**.
4. If you **don't** see the drag area, use the **Vercel CLI**:

```bash
npm install -g vercel
cd /path/to/rewards_social_app_demo_clickable_vercel
vercel        # press Enter for defaults
vercel --prod # final production URL
```

## Local Run

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Notes
- The demo auto-navigates every ~2.5s. **Click anywhere** to stop and take control.
- Files of interest:
  - `pages/index.js` — screens & autoplay logic
  - `styles/global.css` — simple styling
  - `vercel.json` — ensures Next.js build on Vercel
