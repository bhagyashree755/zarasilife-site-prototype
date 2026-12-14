# ZarasiLife prototype v4 (local, not live)

Static prototype built by `python3 build.py`; check with `python3 linkcheck.py`.
v4 keeps all v2 design and v3 motion (motion.css / motion.js, honours prefers-reduced-motion).

## New in v4
- Home: "Choose your door" (5 doors: business, read, Books, creator, Sacred), each with a free lead magnet; all lead to one Beehiiv list (`/subscribe?utm_source=zarasilife&utm_medium=door&utm_campaign=<door>`), with a fallback newsletter link.
- commerce-audit.html: productized offer ladder (free fit call, Store Health Check, Lite / Full Audit, Discovery Sprint, Product-Owner Retainer). Prices approved 14 Dec 2026 (Lite $500–600 / ₹45,000–54,000, Full $1,500 / ₹1,35,000, Sprint $3,000 / ₹2,70,000, Retainer $2,500/month / ₹2,25,000). Included / not included, credit toward retainer month 1, fit check with traffic bands, FAQ, free downloads, and a "How to pay" block (#pay).
- Store Snapshot (commerce-audit.html#snapshot, snapshot.js): client-side Google PageSpeed Insights check, no storage or analytics. Falls back to pagespeed.web.dev when the quota is used up or on errors.
- own-backup.html: e-book waitlist / pre-order for "The Art of Being Your Own Backup" at ₹249; sample chapter by email; "How to pay" block (#pay).
- digital.html: "Before you book" trust strip (process, what you get, sample report preview). No testimonials, logos or numbers.
- assets/downloads/: sample-audit-report.pdf (Shopify Dawn public demo store, not a client) and store-health-checklist.pdf.
- Spiritual and Shop page content is unchanged.

## Open placeholders / TODO
- `PSI_API_KEY` in snapshot.js: free Google Cloud key, restricted to the site referrer. Without it the keyless quota often returns 429 and the fallback link shows.
- Payment (final): Google Pay / UPI to bank account for India, bank transfer in USD abroad, no gateway. `UPI_QR_IMAGE` and `UPI_ID` in build.py are left empty on purpose (QR stays private), so the pages say "UPI QR shared with your invoice" and "Bank transfer – details on your invoice".
- Beehiiv interest tags per door (custom fields / segments). Today the door is tracked by UTM only.
- E-book: two-line description, sample chapter, format, release date, refund terms.
- Digital: permissioned case study placeholder. About: draft bio.
- Cal.com 15min / 30min events are currently free (no payment set up).
