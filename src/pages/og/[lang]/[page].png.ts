import fs from 'node:fs'
import { createRequire } from 'node:module'
import type { APIRoute, GetStaticPaths } from 'astro'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'
import { langs, pages, type Lang, type Page } from '../../../i18n'
import { site, pageMeta } from '../../../data/content'

const require = createRequire(import.meta.url)
const font = (file: string) => fs.readFileSync(require.resolve(`@fontsource/manrope/files/${file}`))
const fonts = [
  { name: 'Manrope', data: font('manrope-latin-500-normal.woff'), weight: 500 as const },
  { name: 'Manrope Greek', data: font('manrope-greek-500-normal.woff'), weight: 500 as const },
  { name: 'Manrope', data: font('manrope-latin-800-normal.woff'), weight: 800 as const },
  { name: 'Manrope Greek', data: font('manrope-greek-800-normal.woff'), weight: 800 as const },
]

// Photo on the right of every share image
const photo = sharp('src/assets/images/boat.jpg').resize(460, 630, { fit: 'cover' }).jpeg({ quality: 80 }).toBuffer()
  .then((b) => `data:image/jpeg;base64,${b.toString('base64')}`)

// Open Color cyan scale
const cyan = { 0: '#e3fafc', 2: '#99e9f2', 7: '#1098ad', 9: '#0b7285' }

export const getStaticPaths = (() =>
  langs.flatMap((lang) => pages.map((page) => ({ params: { lang, page } })))) satisfies GetStaticPaths

const h = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } })

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang
  const page = params.page as Page
  const m = pageMeta[page]
  const tagline = lang === 'el' ? 'Νέος Μαρμαράς · Χαλκιδική' : 'Neos Marmaras · Halkidiki'
  const rating = lang === 'el' ? `${site.rating.score} / 5 · ${site.rating.count} κριτικές στο Google` : `${site.rating.score} / 5 · ${site.rating.count} Google reviews`

  const svg = await satori(
    h('div', { width: 1200, height: 630, display: 'flex' }, [h('div', { width: 740, height: 630, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64, background: cyan[7], color: 'white', fontFamily: 'Manrope, Manrope Greek' }, [
      h('div', { display: 'flex', alignItems: 'center', gap: 20, fontSize: 34, fontWeight: 800 }, [
        h('div', { width: 64, height: 64, borderRadius: 16, background: 'white', color: cyan[7], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30 }, 'ND'),
        h('div', { display: 'flex' }, site.name),
      ]),
      h('div', { display: 'flex', fontSize: m.title[lang].length > 40 ? 52 : 62, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }, m.title[lang]),
      h('div', { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, fontSize: 24, fontWeight: 500, color: cyan[0] }, [
        h('div', { display: 'flex' }, tagline),
        h('div', { display: 'flex', background: cyan[9], padding: '10px 20px', borderRadius: 999, color: 'white' }, rating),
      ]),
    ]), { type: 'img', props: { src: await photo, width: 460, height: 630, style: { objectFit: 'cover' } } }]),
    { width: 1200, height: 630, fonts },
  )
  const png = new Resvg(svg).render().asPng()
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } })
}
