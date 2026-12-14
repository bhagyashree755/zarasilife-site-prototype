# ZarasiLife prototype v3 (not live): v2 + motion

Static, clickable prototype of zarasilife.com, rebuilt to follow Shree's own reference mockup (`/workspace/zarasilife-v2-ref/reference-home.png`).
Every page has `<meta name="robots" content="noindex">` and a "Prototype, not live" badge. Layout, fonts and palette are exactly v2; v3 only adds `motion.css` and `motion.js` plus a few markup hooks. v1 and v2 are untouched.

## Pages
Home `index.html` · Shree `about.html`, `contact.html` · My Universe `life.html`, `lab.html`, `comedy.html`, `travel.html` · `purpose.html` · `digital.html` + `commerce-audit.html` (Zarasi Digital, Cal links) · Creates `creates.html`, `shop.html` · Books & Writing `library.html`, `journal.html` · `watch.html` · Sacred `spiritual.html` · `404.html`

Home, top to bottom: header (ZARASiLiFE / by Shree | श्री, 8-item nav with dropdowns, "Join the Universe" to the newsletter) · hero with real portrait and handwritten "versions" checklist · My Universe (6 cards) · How AI makes me better · The Story Behind ZarasiLife + quote · bottom row (Editorial, Watch, Books & e-books, 1%) · footer.

## Type
- Display serif (H1, section titles, nav, buttons): **Libre Caslon Text**. Compared side by side with Gilda Display, Libre Caslon Display, Marcellus, Rosarivo and Lustria; Caslon Text is the closest match to the reference's weight and shapes.
- Logo: **Cinzel** (its lowercase renders as small caps, giving "ZARASiLiFE").
- Handwriting (checklist, "by Shree"): **Caveat**.
- Body and spaced-caps eyebrows: **Nunito Sans**.

## Palette
Parchment #F8F0EA, blush #F3E4DC, card #FFFAF6, plum headings #4A1B2E, burgundy buttons #5B1F3A, copper underline #B97A55, ink #2E2328, muted #5F4F56, footer #3A1424. Digital keeps the same family, quieter: white / #F6F3EE, charcoal #2A2228, accent #7A1E3E.
Contrast: ink on parchment 13.4, muted on parchment 6.8, muted on blush 6.2, plum on parchment 12.5, white on button 12.3, gold text on parchment 6.3, footer text 13.3. All pass WCAG AA.

## Image credits
- `assets/shree-portrait.png`: Shree's own (from the earlier mockup).
- `assets/img/watch.jpg`: thumbnail of Shree's own YouTube video (youtube.com/@ZaraSiLife), letterbox replaced with a blur.
- `assets/img/editorial.jpg`: the Unsplash photo already used on zarasilife.com for "The Architecture of Silence" (images.unsplash.com/photo-1494500764479-0c8f2919a3d8).
- Free CC0 photos from StockSnap.io (found via the Openverse API), cropped and warmed. No faces.
  - `card-purpose.jpg` Tea Cup, Andrew E Weber, stocksnap.io/photo/tea-cup-0ZS74TCOME
  - `card-digital.jpg` Macbook Computer, Negative Space, stocksnap.io/photo/macbook-computer-6UHHE19YG7
  - `card-creates.jpg` Paint Brushes, Khara Woods, stocksnap.io/photo/paint-brushes-AQ051P63XP
  - `card-comedy.jpg` Microphone Music, Freestocks.org, stocksnap.io/photo/microphone-music-8KQC04JDT0
  - `card-travel.jpg` Coastal Town, Holly's Coastal View, stocksnap.io/photo/coastal-town-PCUZTJAMT7
  - `card-books.jpg` Books Oldbooks, Suzy Hazelwood, stocksnap.io/photo/books-oldbooks-ZMINJHNLV1
  - `story-candle.jpg` Candle Decoration, Christian Mackie, stocksnap.io/photo/candle-decoration-OVEFAJUOXU
  - `one-percent.jpg` Nature Plants, Rodion Kutsaev, stocksnap.io/photo/nature-plants-R6B1B3AEXD
  - `hero-bookshelf.jpg` Books Bookshelf, Startup Stock Photos, stocksnap.io/photo/books-bookshelf-0SP70JWWOK
- Book covers on the home page are typographic (CSS), not images.

## Rules kept
No street address or phone; only connect@zarasilife.com and "Pune, India". No employer or client names, no pen name, no invented testimonials, metrics or awards. Spirituality is presented as tradition.

## Build / check / host
`python3 build.py` regenerates all pages. `python3 linkcheck.py` checks internal links, anchors, noindex and the badge, and pings external URLs. `./shoot.sh <page> <name> <w> <h>` takes a headless-Chrome screenshot (needs a local server on :8766).
Links are relative and `.nojekyll` is included, so the folder works as-is on GitHub Pages at any repo path.

## v3 motion layer
Files: `motion.css` (all animation, wrapped in `prefers-reduced-motion:no-preference`), `motion.js` (about 200 lines, vanilla, no libraries). Added hooks in `build.py`: hero words/checklist spans, hero `.bg/.glow/.motes`, quote brush SVG.
- Load: soft page fade; hero eyebrow, headline (word by word), intro and buttons stagger in; the copper underline under "Who I Am." draws itself (SVG stroke); bookshelf eases in, portrait rises.
- Handwritten checklist: each word is written left to right, each tick pops, then "… and a few more versions ♡"; afterwards Founder / Dreamer / Seeker / Storyteller cycle underneath (the only new words).
- Hero: mouse parallax (bookshelf, portrait and checklist at different depths) plus a gentle scroll parallax; warm lamp glow that flickers softly; 12 dust motes (6 on phones). Loops pause when the hero is off-screen or the tab is hidden.
- Scroll reveals: IntersectionObserver, fade-up and stagger; only elements below the fold are ever hidden, so nothing flashes.
- Universe cards: lift and soft shadow, slow image zoom, arrow slides right, light 3D tilt (desktop pointer only).
- AI strip: four threads draw down, a faint light travels along each, and the heading gets a one-off warm sheen. No imagery.
- Quote: fades in, opening mark settles, ink-brush underline draws slowly.
- Nav: shrinks and blurs on scroll (no layout shift: the bar is a fixed-height box with a scaled background), dropdowns fade and slide, animated hover underline, mobile menu slides in with staggered items (Escape, outside click and link click close it).
- Buttons: soft diagonal sheen and 1px lift on hover.
- Page-to-page: cross-document View Transitions (fade; nav and badge persist) where supported, otherwise a 0.25s CSS/JS fade.
- Zarasi Digital and Commerce review: no hero animation, no particles, no glow, no tilt, no sheen. Only small reveals, hover states and the shared nav.
- Safety: reduced-motion visitors get the static v2 page; without JS everything is visible (the `js` class is added in `<head>` and removed after 3.5s if motion.js never loads); animated properties are transform/opacity only.
