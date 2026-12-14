# ZarasiLife prototype (not live)

A clickable static prototype of the restructured zarasilife.com. Plain HTML + one CSS file, no build step needed to view it.
Every page carries `noindex` and a "Prototype, not live" ribbon. Shop, journal and legal links point to the real live pages on zarasilife.com; everything else is local.

## Pages
`index` (founder-first home) · `about` · `life` · `journal` · `shop` · `library` · `lab` · `spiritual` (discreet, tradition not claims) · `digital` (Zarasi Digital) · `commerce-audit` · `contact`

Nav (4 + CTA): About, Life, Library, Lab, "For businesses" -> Zarasi Digital. Spiritual sits behind a quiet ✦ link. Hidden shelf (not in nav): Bloom, Smaran, Connect, ONE, Comedy appear only as short status cards on the Lab.

## Palette (one master system, two moods)
| Role | Life | Digital |
|---|---|---|
| Base | ivory #FAF7F2 / blush #F5E6E1 | white / #F6F3EE |
| Text | #2A2430 | #23212A |
| Accent | burgundy #5E1330 | #7A1E3E |
| Gold (sparingly) | #765217 text, #D3AA72 lines | none |
| Headings | Cormorant Garamond | Inter |
| Body | Inter | Inter |

Contrast (WCAG AA needs 4.5 for body text): ink on ivory 13.99, muted #5C5560 on ivory 6.67, burgundy on ivory 12.1, gold text on ivory 4.97, white on burgundy 13.03, gold-light on burgundy 9.75, ink on white 15.88, muted on white 7.81, accent on white 10.08. No dark navy, no emoji, no AI imagery, no animated backgrounds.

Mobile-first, sticky header with a Menu button under 860px, skip link, visible focus states.

## Rules honoured
No street address or phone number; only connect@zarasilife.com and "Pune, India". No employer, client or previous-employer names. No pen name. No invented metrics, testimonials, logos or faces; the only photo is Shree's own. Placeholders are marked.

## Hosting on GitHub Pages
Links are relative, so it works at any repo path. Push the folder contents to a repo, then Settings > Pages > Deploy from branch `main` / root. The `.nojekyll` file is included.

`python3 build.py` regenerates the pages; `python3 linkcheck.py` checks internal links.
