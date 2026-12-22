# Nomad Diving School

Website for [Nomad Diving School](https://www.nomaddivingschool.com), an SSI dive center in Neos Marmaras, Sithonia, Halkidiki.

Built with [Astro](https://astro.build) as a fully static site, styled with [Open Color](https://yeun.github.io/open-color/), and deployed to GitHub Pages on every push to `main`.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321/nomad-diving-school/
npm run build    # outputs to dist/
```

## Where things live

- `src/data/site.ts`: contact details, offers, prices, team and reviews. Most content edits happen here.
- `src/pages/index.astro`: the homepage.
- `src/styles/global.css`: Open Color tokens and shared styles.

## To do

- Move photos from Wix (`static.wixstatic.com`) into `public/images`.
- Point `www.nomaddivingschool.com` at GitHub Pages, then update `site` and `base` in `astro.config.mjs`.
- Greek version of the site.
