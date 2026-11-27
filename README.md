# Winter Arc

Cinematic interactive site for $WINTER. React + Vite, Framer Motion, GSAP ScrollTrigger, canvas snowfall.

## Edit your details
Open `src/config.js` and set `contract`, `buyUrl`, `xUrl`.

## Images
The banner (`public/banner.jpg`) and kitten (`public/kitten.jpg`) are already wired in. Swap the files to change them.
The click zone over the banner kitten is `.banner-kitten` in `src/styles.css` (percent-based, so it scales with the image).

## Run locally
```
npm install
npm run dev
```

## Deploy (GitHub → Vercel)
1. Create a GitHub repo, then:
   ```
   git init && git add . && git commit -m "Winter Arc"
   git branch -M main
   git remote add origin https://github.com/YOU/winter-arc.git
   git push -u origin main
   ```
2. vercel.com → Add New Project → import the repo.
3. Vercel auto-detects Vite (build `npm run build`, output `dist`). Click Deploy.
