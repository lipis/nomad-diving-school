import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

// Served from GitHub Pages at https://lipis.github.io/nomad-diving-school/
// When the custom domain moves over, set site to https://www.nomaddivingschool.com and drop base.
export default defineConfig({
  site: 'https://lipis.github.io',
  base: '/nomad-diving-school',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/og/'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', el: 'el' } },
    }),
  ],
})
