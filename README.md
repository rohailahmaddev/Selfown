# Rohail Ahmad — Portfolio

Portfolio site positioned for white-label partnerships with digital agencies.
Stack: React 19, Vite, Tailwind CSS 4, React Router, Framer Motion.

## Run

```bash
npm install
cp .env.example .env   # fill in VITE_API_URL for the /blogs pages; VITE_FORM_ENDPOINT is optional
npm run dev            # development
npm run build          # production build in dist/
```

## Where to edit things

| What | File |
| --- | --- |
| Email, phone, WhatsApp, LinkedIn, GitHub, CV link | `src/data/site.js` |
| Projects (status, implemented / in progress, stack, GitHub and demo links) | `src/data/projects.js` |
| Project screenshots | drop `.png/.jpg/.webp` files into `src/assets/projects/rblogs/` or `src/assets/projects/eclass/`; they show up automatically |
| Hero animated phrases | `src/components/sections/HeroSkillAnimation.jsx` |
| Agency partnership section | `src/components/sections/Partnership.jsx` |

## Structure

```
src/
  api/                 blog API calls
  assets/{icons,images,projects}
  components/
    layout/            NavBar, Footer, PageLayout, dividers
    sections/          page sections (Hero, Partnership, Projects, Contact, ...)
    ui/                small reusable pieces (Loader, Avatar, SectionHeading, Accordion)
  context/             loading state
  data/                site.js, projects.js
  pages/               one file per route
```

## Before going live

1. Add your own CV as `public/Rohail-Ahmad-CV.pdf` and set `cvUrl` in `src/data/site.js` (the button stays hidden until then).
2. Add real screenshots, plus `repo` / `demo` links in `src/data/projects.js` once they are public and working.
3. Set `VITE_FORM_ENDPOINT` (Formspree or Web3Forms) so the contact form sends directly. Without it the form opens the visitor's email app.
4. Confirm the WhatsApp number in `src/data/site.js`.

`vercel.json` already contains the SPA rewrite needed for deep links on Vercel. On Firebase Hosting, add the equivalent rewrite to `firebase.json`.

See `docs/CLIENT-ACQUISITION-PLAYBOOK.md` for the outreach plan.
