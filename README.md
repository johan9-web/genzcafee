# The Cafe — Landing Website

A premium, conversion-focused landing page for **The Cafe**, Indiranagar (Bengaluru).
Built with **React 19 + Vite 7 + TypeScript + Tailwind CSS 4**.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed in your terminal.

## Table bookings

The reservation form delivers bookings to the cafe. Copy `.env.example` to
`.env.local` and set at least one of:

| Variable | What it does |
|---|---|
| `VITE_CAFE_WHATSAPP` | Cafe WhatsApp number (e.g. `919876543210`). The guest's booking opens in WhatsApp as a pre-filled message to this number. |
| `VITE_BOOKING_ENDPOINT` | Optional URL that receives each booking as a JSON POST, e.g. a free [Formspree](https://formspree.io) form, which emails the owner and keeps a log. If it fails, guests can fall back to WhatsApp. |

On Vercel, add the same variables under **Project → Settings → Environment
Variables** and redeploy. With neither set, bookings only save in the guest's
own browser (a notice shows in dev).

## Build

```bash
npm run build
```

Static output goes to `dist/`.

## Deploy to Vercel

### Option A — Import the repo (recommended)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects **Vite**. Leave all settings at defaults:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
4. Click **Deploy**. Done.

`vercel.json` is already included — SPA rewrites, asset caching, and build config are pre-configured. Do not change these unless you know why.

### Option B — Drag & drop

You can also drag the project folder onto [vercel.com/new](https://vercel.com/new), but connecting the Git repo is better for auto-deploys on every push.

### Troubleshooting

| Symptom | Fix |
|---|---|
| `Command "npm run build" exited with 1` | Check that `package-lock.json` is committed. Do not delete it. |
| 404 on refresh / deep links | The included `vercel.json` rewrite handles this — don't remove it. |
| Blank page | In Vercel → Settings → General, confirm **Framework Preset = Vite** and **Output Directory = dist**. |
| Build works locally but not on Vercel | Ensure Node version is 18+ (Project Settings → Node.js Version). |
| Images or video missing | Confirm the `public/` folder (with `images/` and `videos/`) is committed to the repo. |

## Project structure

```
├── index.html            # Entry HTML + meta tags
├── vercel.json           # Vercel build + routing config
├── vite.config.ts        # Vite + Tailwind + single-file plugin
├── tsconfig.json
├── package.json
├── public/
│   ├── images/           # Photography used across sections
│   └── videos/           # Ambient background video loops
└── src/
    ├── main.tsx          # React root
    ├── App.tsx           # Section order + modal/dock wiring
    ├── index.css         # Tailwind 4 theme + animations
    ├── components/       # Navbar, Hero, Playground, Reservation, etc.
    ├── data/             # Drink catalog
    └── utils/            # cn(), confetti engine
```

## Features

- Centered wordmark navbar, cinematic video hero, live IST open-status pill
- Group-chat phone mockup, index-list "Why" section with sticky image preview
- Text-only menu with order-online modal (Swiggy / Zomato deep links)
- Playground: drink-finder quiz, pomodoro focus timer, vote battle, daily stamp card, "Find your buddy" gauntlet
- Full reservation system (name, phone, date, time, party size, occasion, seating, validation, booking codes, localStorage)
- Google Maps embed + directions, scroll progress, magnetic buttons, film grain, reduced-motion support

## Notes

- This is a static front-end build. Forms persist to `localStorage`; no backend required.
- Do not edit `dist/` — it is regenerated on every build.
