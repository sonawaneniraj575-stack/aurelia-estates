# Aurelia Estates

An editorial, ultra-luxury architectural real estate website for private cliffside villas — built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **GSAP** (`useGSAP` + `ScrollTrigger`), **Lenis**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Minimalist Split-Curtain Preloader**: Deep Espresso Charcoal (`#1A1816`) vertical split curtain with a centered Brushed Champagne Brass (`#B5945B`) progress rule.
- **Weighted Smooth Scrolling**: `Lenis` synchronized directly with `gsap.ticker` and `ScrollTrigger.update`.
- **Editorial Hero Choreography**: Full-bleed masked architectural image scrubbing smoothly from `scale(1.15)` → `scale(1.0)` on scroll, paired with staggered line-by-line **Cormorant Garamond** reveals.
- **Pinned Horizontal Villa Showcase**: Four signature cliffside residences (`Villa Solis`, `Villa Vespera`, `Villa Caldera`, `Villa Mirador`) with horizontal image parallax, live brass progress hairline, and toggleable CAD blueprint overlays.
- **Custom Brass Cursor**: Subtle `12px` champagne brass dot expanding into a glassmorphic `EXPLORE VILLA` pill over property imagery (fine-pointer devices only).
- **Interactive Floorplan Drawer**: Slide-over technical specification panel (`[0.16, 1, 0.3, 1]`) with level switcher tabs, interactive SVG room callouts, and full specification matrix.
- **Materiality Chapter & Private Inquiry**: Deep Espresso Charcoal sanctuary section with an interactive four-material dossier ledger and hairline-ruled viewing inquiry form.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
