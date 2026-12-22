export const langs = ['en', 'el'] as const
export type Lang = (typeof langs)[number]
export type T = Record<Lang, string>

export const meta: Record<Lang, { name: string; flag: string; locale: string; html: string }> = {
  en: { name: 'English', flag: 'gb', locale: 'en_US', html: 'en' },
  el: { name: 'Ελληνικά', flag: 'gr', locale: 'el_GR', html: 'el' },
}

export const pages = ['home', 'courses', 'diving', 'dive-sites', 'about', 'contact'] as const
export type Page = (typeof pages)[number]

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Path of a page in a language, with the site base. */
export function href(lang: Lang, page: Page, hash = ''): string {
  const prefix = lang === 'en' ? '' : `/${lang}`
  const slug = page === 'home' ? '/' : `/${page}/`
  return `${base}${prefix}${slug}${hash}`
}

export function asset(path: string): string {
  return `${base}/${path.replace(/^\//, '')}`
}

export const ui = {
  nav: {
    home: { en: 'Home', el: 'Αρχική' },
    courses: { en: 'Courses', el: 'Σεμινάρια' },
    diving: { en: 'Diving', el: 'Καταδύσεις' },
    'dive-sites': { en: 'Dive sites', el: 'Σημεία κατάδυσης' },
    about: { en: 'About', el: 'Η ομάδα' },
    contact: { en: 'Contact', el: 'Επικοινωνία' },
  } satisfies Record<Page, T>,
  book: { en: 'Book a dive', el: 'Κλείστε κατάδυση' },
  bookNow: { en: 'Book now', el: 'Κράτηση' },
  menu: { en: 'Menu', el: 'Μενού' },
  language: { en: 'Language', el: 'Γλώσσα' },
  reviews: { en: 'Google reviews', el: 'κριτικές στο Google' },
  googleReview: { en: 'Google review', el: 'Κριτική στο Google' },
  from: { en: 'from', el: 'από' },
  perPerson: { en: 'per person', el: 'ανά άτομο' },
  ownGear: { en: 'with own equipment', el: 'με δικό σας εξοπλισμό' },
  askUs: { en: 'Ask us', el: 'Ρωτήστε μας' },
  learnMore: { en: 'Learn more', el: 'Περισσότερα' },
  call: { en: 'Call', el: 'Καλέστε' },
  directions: { en: 'Directions', el: 'Οδηγίες' },
  rights: { en: 'SSI dive center in Neos Marmaras, Halkidiki', el: 'Καταδυτικό κέντρο SSI στον Νέο Μαρμαρά Χαλκιδικής' },
}

export const t = (s: T, lang: Lang) => s[lang]
