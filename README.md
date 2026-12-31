# Lou's Beauty Lounge — Independent Concept Demo

A concept website built as a portfolio/client-acquisition demo for **Lou's Beauty Lounge**, Unit 2, Crown Courtyard, Stone, Staffordshire (opened 28 November 2026; founder Louiza-Rae Wilcox).

> **Independent concept demo — not affiliated with or endorsed by Lou's Beauty Lounge. Imagery is AI concept imagery, not the actual salon.** All prices shown are demo prices, concept only — not the salon's real prices. No reviews, statistics or opening clock-times are claimed; the verified opening pattern is normally Tuesday–Saturday with late-evening appointments.

## What's inside
- `index.html` / `styles.css` / `app.js` — static site, no build step. Open `index.html` or serve the folder.
- `assets/` — four AI-generated photorealistic concept images (hero portrait 3:4; lash treatment, glass-skin facial and salon interior 4:3), one blush/cream art direction, labelled as AI concept imagery in captions, alt text and footer.
- `lous-beauty-lounge-demo.mp4` — 44-second demo video made from real screenshots of the site.
- `qa/` — headless-Chrome QA script (`qa.mjs`, CDP) and desktop (1440px) / mobile (390px) screenshots.

## Design
Soft editorial beauty-magazine format (deliberately different from recent dark-pub and bakery/café concepts): warm cream `#faf3ec`, blush `#eec9bd`, cocoa `#4a2e26`, rose `#b96a52`; Fraunces serif display + Manrope sans; arch-shaped image masks; split hero with oversized typography; tilted marquee strip; treatment menu as elegant price-list rows; founder timeline (loft → lounge at 19); scroll-reveal motion, hover lifts and image zoom.

## 3D scroll film (2026-12-31)
Pinned, scroll-scrubbed "arch portal" film: three arch panels (lashes → glass skin → lounge) rotate in CSS 3D (rotateY/translateZ/scale) with inertia-smoothed scroll, a progress bar and changing headlines, so scrolling plays like a video. Hero depth parallax, 3D tilt on mood cards, menu-arch depth drift. Transform/opacity only for mobile smoothness; `prefers-reduced-motion` falls back to a static three-panel grid.

## AI feature — Glow Finder
An interactive treatment recommender (chips + free-text input, plus a "which look are you chasing?" mood picker that feeds into it). It asks goal → occasion → upkeep preference, recommends only treatments the salon actually offers (bespoke lash extensions, Korean lash lift, brow wax/tint/shape, Korean glass-skin and signature facials) with reasoning, then drafts an on-page demo booking summary (name / treatment / occasion / preferred day). Nothing is sent anywhere; real bookings are via Instagram @lous.beauty.loft.

## Facts & sources
Verified facts only, from local launch coverage: A Little Bit of Stone, "Lou's Beauty Lounge to open in Stone's Crown Courtyard" (November 2026) and its linked social profiles. No website or public email was found for the business in checked sources; it trades via Instagram/Facebook (@lous.beauty.loft).
