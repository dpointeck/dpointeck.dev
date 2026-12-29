export type Locale = 'en' | 'de'

/** English pages keep the plain URLs, German ones live under /de. */
export const getLocalePaths = () => [
  { params: { locale: undefined }, props: { locale: 'en' as const } },
  { params: { locale: 'de' }, props: { locale: 'de' as const } },
]

/** The URL of a page, given as its English path, such as `/about` or `/`. */
export const localize = (path: string, locale: Locale) =>
  locale === 'en' ? path : `/de${path === '/' ? '' : path}`

export const ui = {
  en: {
    about: 'about',
    projects: 'projects',
    journal: 'journal',
    uses: 'uses',
    home: 'home',
    main: 'Main',
    siteNotice: 'Site Notice',
    privacy: 'Privacy',
  },
  de: {
    about: 'über mich',
    projects: 'projekte',
    journal: 'journal',
    uses: 'setup',
    home: 'Startseite',
    main: 'Hauptmenü',
    siteNotice: 'Impressum',
    privacy: 'Datenschutz',
  },
}
