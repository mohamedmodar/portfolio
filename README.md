# Mohamed Ibrahem: portfolio

My personal website: who I am, what I've built, and how to reach me.

**Live site:** https://mohamed-ibrahem.vercel.app/

I'm a software engineer from Alexandria, Egypt, working mostly on backend, APIs and data. The design borrows from an ancient Egyptian tomb ceiling at night: deep blue, gold stars, and faint line drawings of the ankh, djed, scarab, feather of Ma'at and the eye of Horus.

## What's on it

- **How I build.** An interactive 3D pyramid made of particles. Each layer is one level of the stack, from data at the base to the product at the top. Point at a layer, or pick one from the list, to see the tools and an example. You can also scatter it and watch it rebuild.
- **Work.** Two full projects, Inveslty and NovaLearn, each with screenshots (click to enlarge), an architecture diagram and what I did. Two smaller data studies follow.
- **About, skills and experience.** Includes a timeline of roles.
- **Two CVs.** One for full-stack roles and one for AI and data roles; visitors choose which to download.
- **Contact.** A form that sends straight to my inbox through Formspree, plus WhatsApp and email.
- **Starry sky.** A slow starfield with the occasional shooting star stays behind the whole page.

The site works on phones, supports keyboard navigation, and turns off motion for visitors who ask their system for less animation.

## Built with

- React 19 and Vite
- Three.js for the 3D pyramid, loaded only when needed so the first screen stays fast
- A 2D canvas for the starfield
- Plain CSS: no UI framework
- Formspree for the contact form
- Hosted on Vercel

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

Other commands:

```bash
npm run build     # production build into dist/
npm run preview   # serve the production build
npm run lint      # check the code with oxlint
```

## Project structure

```
src/
  content.js     all the text: profile, projects, skills, experience
  App.jsx        page layout and sections
  Pyramid.jsx    the interactive 3D pyramid
  StarSky.jsx    the starfield background
  BgSymbol.jsx   the faint Egyptian symbols behind each section
  CvMenu.jsx     the CV download menu
  index.css      all styles
public/
  cv/            the two CV PDFs
  projects/      project screenshots
```

To change any text on the site, edit `src/content.js`. To replace a CV, put the new PDF in `public/cv/` under the same file name.

## Deploy

The site is deployed on Vercel's free Hobby plan, and every push to `main` updates it automatically.

To deploy your own copy, import the repository at https://vercel.com/new. Vercel detects Vite, so no extra settings are needed.

The contact form uses the Formspree ID set in `src/content.js`. To use a different form, set the `VITE_FORMSPREE_ID` environment variable in Vercel, or change the ID in `content.js`.


