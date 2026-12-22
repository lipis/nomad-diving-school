# Nomad Diving School

Website for [Nomad Diving School](https://www.nomaddivingschool.com), an SSI dive center in Neos Marmaras, Sithonia, Halkidiki.

Built with [Astro](https://astro.build) as a fully static site in English and Greek, styled with [Open Color](https://yeun.github.io/open-color/), with a [flag-icons](https://github.com/lipis/flag-icons) language switcher. Deployed to GitHub Pages on every push to `main`.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321/nomad-diving-school/
npm run build    # outputs to dist/
```

## Where things live

- `src/data/content.ts`: contact details, prices, courses, team, reviews and page titles, in both languages. Most content edits happen here.
- `src/i18n.ts`: languages, page list, links and shared UI strings.
- `src/views/`: one component per page, rendered for each language by the thin wrappers in `src/pages/` (English) and `src/pages/el/` (Greek).
- `src/pages/og/[lang]/[page].png.ts`: Open Graph share images, generated at build time with satori.
- `src/assets/images/`: photos, optimised to responsive WebP at build time by `astro:assets`.
- `src/styles/global.css`: Open Color tokens and shared styles.

## To do

- Point `www.nomaddivingschool.com` at GitHub Pages, then update `site` and `base` in `astro.config.mjs`.
- Self-host the map instead of the Google Maps embed, if wanted.
