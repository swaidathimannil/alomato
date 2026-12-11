# Alomato

A premium, dependency-free marketing site for Alomato, an independent AI automation studio.

## Preview

```bash
python3 -m http.server 4173 --bind 0.0.0.0
```

Then open `http://localhost:4173/`. There is no build step; all assets and links are relative.

## Structure

- `index.html` — redesigned homepage with an interactive lead-journey demo
- `case-studies/` — case-study index and three interactive, narrative builds
- `assets/site.css` — one shared design system for every page
- `assets/site.js` — shared progressive enhancements: navigation, scroll state, reveals, pointer light, and the hero demo
- `assets/fonts/` — self-hosted Plus Jakarta Sans, licensed under the SIL Open Font License (`OFL.txt`)
- `assets/*.jpg` — bespoke editorial imagery used in the hero, case cards, and case-study pages

## Notes

- The original audit form, email, Instagram, and Discord links are preserved.
- Case-study timelines, workflow nodes, chat simulations, and counters continue to work; autoplay now respects reduced-motion preferences.
- Content remains readable without JavaScript. Motion and interactive flourishes are progressive enhancements.
- The site is responsive down to small mobile widths and includes keyboard focus states, skip navigation, semantic landmarks, and reduced-motion support.
