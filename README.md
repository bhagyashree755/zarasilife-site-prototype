# ZarasiLife prototype v2 (not live)

Static, clickable prototype of zarasilife.com, rebuilt to follow Shree's own reference mockup (`/workspace/zarasilife-v2-ref/reference-home.png`).
Every page has `<meta name="robots" content="noindex">` and a "Prototype, not live" badge. v1 is untouched at `/workspace/zarasilife-prototype/`.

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
