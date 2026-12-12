# Alomato

A premium, dependency-free marketing site for Alomato, an independent AI automation studio.

## Preview

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Then open `http://localhost:4173/`. There is no build step; all assets and links are relative.

## Structure

- `index.html` — redesigned homepage with an interactive lead-journey demo
- `study-abroad/` — landing page for the Study Abroad Consultancy Automation industry solution
- `case-studies/` — case-study index and four interactive, narrative builds (three real builds plus an illustrative solution case study)
- `assets/site.css` — one shared design system for every page
- `assets/site.js` — shared progressive enhancements: navigation, scroll state, reveals, pointer light, and the hero demo
- `assets/fonts/` — self-hosted Plus Jakarta Sans, licensed under the SIL Open Font License (`OFL.txt`)
- `assets/*.jpg` — optimized JPEG fallbacks and social-preview images
- `assets/*.webp` — responsive high-resolution image variants; CSS backgrounds select DPR-aware sizes, while case cards use width-based `srcset` candidates

## Search and answer-engine discovery

- The canonical production base is `https://swaidathimannil.github.io/alomato/` (the current GitHub Pages URL). Update canonicals, social URLs, `sitemap.xml`, `robots.txt`, and `llms.txt` together if the published domain changes.
- Every indexable page has a unique title, description, canonical URL, Open Graph/Twitter preview, and Schema.org JSON-LD.
- `sitemap.xml` lists the seven public pages; `robots.txt` references it. On the current GitHub Pages project URL, that file is served under `/alomato/`; submit the sitemap directly in search consoles because the repository cannot control the host-root `/robots.txt`. A custom domain would allow host-root crawl directives.
- `llms.txt` gives answer engines a concise, factual description of the studio, services, case studies, FAQ, caveats, and contact routes.
- The homepage FAQ is visible in the page and mirrored as `FAQPage` structured data. Case studies include article and breadcrumb structured data.

## Notes

- The original audit form, email, Instagram, and Discord links are preserved.
- Case-study timelines, workflow nodes, chat simulations, and counters continue to work; autoplay now respects reduced-motion preferences.
- Content remains readable without JavaScript. Motion and interactive flourishes are progressive enhancements.
- The site is responsive down to small mobile widths and includes keyboard focus states, skip navigation, semantic landmarks, and reduced-motion support.
