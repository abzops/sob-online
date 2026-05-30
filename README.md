# Science of Breath Website

Premium React + Vite landing page for a guided breathwork / emotional healing experience.

## What was upgraded

- Rebuilt the visual system with a cinematic dark wellness look, glass cards, improved typography, and responsive spacing.
- Upgraded the hero section with clearer messaging, stronger calls to action, trust chips, and an animated breathing visual.
- Reworked navigation with active-section highlighting, mobile overlay menu, progress bar, and accessible controls.
- Improved the interactive breathing experience with phase timing, progress feedback, pause/resume, reset, and clearer guidance.
- Rebuilt the registration form as a calmer multi-step flow with validation, progress state, privacy note, and success screen.
- Added a single configuration file for contact/social links: `src/siteConfig.js`.
- Added optional webhook support for form submissions through `VITE_FORM_WEBHOOK_URL`.
- Updated SEO metadata, favicon path, accessibility focus states, reduced-motion behavior, and production build output.

## Local setup

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The built site is generated in `dist/`.

## Contact and social links

Edit this file once:

```bash
src/siteConfig.js
```

Replace the placeholder WhatsApp URL with your real number in international format:

```js
whatsappUrl: 'https://wa.me/919876543210'
```

## Optional form webhook

Copy `.env.example` to `.env` and set:

```bash
VITE_FORM_WEBHOOK_URL=https://your-form-endpoint.example/submit
```

If no webhook is set, the form runs in demo mode and still shows the success state.
"# sob-online" 
