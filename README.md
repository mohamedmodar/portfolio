# Mohamed Ibrahem: personal website

React + Vite + Three.js. All text lives in `src/content.js`. Edit it there.

## Run it on your computer

```
npm install
npm run dev
```

Then open http://localhost:5173

## Put it online (free, on Vercel)

1. **Create a GitHub repository.** Go to https://github.com/new, name it `portfolio`, keep it Public, and don't add a README. Click *Create repository*.
2. **Push this folder.** In a terminal inside this `site` folder:
   ```
   git init
   git add .
   git commit -m "First version of my website"
   git branch -M main
   git remote add origin https://github.com/mohamedmodar/portfolio.git
   git push -u origin main
   ```
3. **Deploy.** Go to https://vercel.com/signup and choose *Continue with GitHub* (the Hobby plan is free). Click *Add New… → Project*, import `portfolio`, and click *Deploy*. Vercel detects Vite automatically.
4. Your site will be at `https://portfolio-<something>.vercel.app`. You can rename it in Project → Settings → Domains, for example to `mohamed-ibrahem.vercel.app`.

After that, every `git push` updates the site automatically.

## Turn on the contact form

1. Create a free account at https://formspree.io and make a new form. It gives you an ID like `xyzabcd` (from `https://formspree.io/f/xyzabcd`).
2. In Vercel: Project → Settings → Environment Variables. Add `VITE_FORMSPREE_ID` with that ID, then redeploy.

Until then, the form opens the visitor's email app with the message filled in.
