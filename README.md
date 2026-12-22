# Medirest Hospital Website

Built with Astro + Tailwind CSS, hosted on Cloudflare Pages.
Designed, built & secured by Katonium Concepts.

## Run it locally

```bash
npm install
npm run dev        # open http://localhost:4321
npm run build      # production build into dist/
```

## Where to edit things

| What | File |
|---|---|
| Phone, email, address, hours, WhatsApp | `src/data/site.ts` |
| Departments (name, text, icon, online yes/no) | `src/data/site.ts` → `departments` |
| Doctors | `src/data/site.ts` → `doctors` |
| Patient reviews (real ones only) | `src/data/site.ts` → `testimonials` |
| Brand colours and fonts | `src/styles/global.css` → `@theme` |
| Header / footer | `src/components/Header.astro`, `Footer.astro` |
| Pages | `src/pages/` |

Search the code for `TODO` to see everything waiting on the hospital.

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Framework preset: **Astro** · Build command: `npm run build` · Output: `dist`.
4. Add the custom domain once DNS is on Cloudflare (copy the MX records first!).

## Roadmap

- **Phase A (now):** full site, booking form front end, telemedicine pages.
- **Phase B:** `/api/book` Pages Function → D1 database, Turnstile, Paystack payment,
  RealtimeKit video link, doctor portal behind Cloudflare Zero Trust.

## Design & motion notes

- **Idea:** hospital wayfinding signage. Barlow (DIN-style) type, square sign panels, colour used only for meaning:
  red = emergency, blue = book / navigate, teal = online / telemedicine.
- **Motion** lives in `src/scripts/motion.ts` (GSAP + ScrollTrigger + Lenis smooth scroll). Add these attributes to use it:
  - `data-hero-line` on a `.line-mask` wrapper — headline line rises on load
  - `data-mask-heading` on an `h2` containing `.line-mask` spans — lines rise when scrolled to
  - `data-wipe` on an image wrapper — image reveals with a vertical wipe
  - `data-parallax` on an image — slow zoom + scroll drift
  - `data-count="2"` — number counts up
  - `data-step` — dims until scrolled to (telemedicine steps)
  - `data-directory` / `data-img` / `data-preview` — photo follows the cursor over the services list
- All motion is switched off for visitors with "reduce motion" turned on.
