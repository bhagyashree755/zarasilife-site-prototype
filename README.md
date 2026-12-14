# ZarasiLife prototype v4 (local, not live)

Static prototype built by `python3 build.py`; check with `python3 linkcheck.py`.
v4 keeps all v2 design and v3 motion (motion.css / motion.js, honours prefers-reduced-motion).

## New in v4
- Home: "Choose your door" (5 doors: business, read, Books, creator, Sacred), each with a free lead magnet; all lead to one Beehiiv list (`/subscribe?utm_source=zarasilife&utm_medium=door&utm_campaign=<door>`), with a fallback newsletter link.
- commerce-audit.html: productized offer ladder (free fit call, Store Health Check, Lite / Full Audit, Discovery Sprint, Product-Owner Retainer). Every price, timeline and term is marked DRAFT. Included / not included, credit toward retainer month 1, fit check with traffic bands, FAQ, invoice / UPI payment box, free downloads.
- Store Snapshot (commerce-audit.html#snapshot, snapshot.js): client-side Google PageSpeed Insights check, no storage or analytics. Falls back to pagespeed.web.dev when the quota is used up or on errors.
- own-backup.html: e-book waitlist / pre-order for "The Art of Being Your Own Backup" at ₹249 (draft); sample chapter by email.
- digital.html: "Before you book" trust strip (process, what you get, sample report preview). No testimonials, logos or numbers.
- assets/downloads/: sample-audit-report.pdf (Shopify Dawn public demo store, not a client) and store-health-checklist.pdf.
- Spiritual and Shop page content is unchanged.

## Open placeholders / TODO
- `PSI_API_KEY` in snapshot.js: free Google Cloud key, restricted to the site referrer. Without it the keyless quota often returns 429 and the fallback link shows.
- `RAZORPAY_PAGE` (audit) and `PREORDER_PAGE` (e-book) in build.py: empty until the payment account exists.
- Beehiiv interest tags per door (custom fields / segments). Today the door is tracked by UTM only.
- E-book: two-line description, sample chapter, format, release date, refund terms.
- All DRAFT prices, timelines, the 30-day credit window and the retainer terms need sign-off.
- Digital: permissioned case study placeholder. About: draft bio.
- Cal.com 15min / 30min events are currently free (no payment set up).
