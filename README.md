# Winter Arc

Cinematic interactive site for $WINTER. React + Vite, Framer Motion, GSAP ScrollTrigger, canvas snowfall.

## Edit your details
Open `src/config.js` and set `contract`, `buyUrl`, `xUrl`.

## Use your real kitten
1. Export the kitten as a **transparent PNG** → `public/kitten.png`
2. In `src/config.js` set `kittenSrc: "/kitten.png"`
(The placeholder kitten has live eye-tracking; your image gets subtle head-follow movement instead.)
Optionally add the WINTER banner as `public/banner.jpg` and reference it in `.hero` CSS.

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
