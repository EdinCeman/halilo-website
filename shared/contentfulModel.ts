import type { Copy, Lang } from './siteContent'

/**
 * Single source of truth for the Contentful content model.
 *
 * Shared by:
 *   - scripts/contentful-setup.ts  (creates content types + the `sl` locale)
 *   - scripts/contentful-seed.ts   (imports the bundled content as entries)
 *   - server/utils/contentful.ts   (reads entries back into the Copy shape)
 *
 * Keeping the field lists here means the three never drift apart.
 */

// Contentful locale codes. The app uses 'en' / 'si'; Contentful uses a default
// locale (en-US) plus a Slovenian locale (sl).
export const LOCALE_DEFAULT = 'en-US'
export const LOCALE_SL = 'sl'

export const LOCALE_BY_LANG: Record<Lang, string> = {
  en: LOCALE_DEFAULT,
  si: LOCALE_SL,
}

// Content type IDs.
export const TYPE = {
  generalCopy: 'generalCopy',
  sectionCopy: 'sectionCopy',
  formCopy: 'formCopy',
  service: 'service',
  step: 'step',
  event: 'event',
  testimonial: 'testimonial',
  menu: 'menu',
} as const

export type ScalarType = 'Symbol' | 'Text'

export interface CopyFieldDef {
  /** Field id === key on the Copy interface. */
  key: Extract<keyof Copy, string>
  type: ScalarType
}

const S = (key: CopyFieldDef['key']): CopyFieldDef => ({ key, type: 'Symbol' })
const T = (key: CopyFieldDef['key']): CopyFieldDef => ({ key, type: 'Text' })

/** Nav, CTAs, footer and a few stray labels. */
export const GENERAL_FIELDS: CopyFieldDef[] = [
  S('navServices'), S('navRefs'), S('navEvents'), S('navContact'), S('navOrder'),
  S('langSwitch'), S('ctaOrder'), S('ctaMore'), S('ctaOrderShort'),
  S('statYears'), S('igTitle'), S('menuCustomOption'),
  T('footerBlurb'), S('footerContact'), S('footerNav'),
]

/** Per-section kickers, titles and bodies. */
export const SECTION_FIELDS: CopyFieldDef[] = [
  S('welcomeKicker'), S('welcomeTitle'), T('welcomeBody'),
  S('servicesKicker'), S('servicesTitle'), T('servicesBody'),
  S('stepsTitle'),
  S('menusKicker'), S('menusTitle'), T('menusBody'),
  S('menusPagePrev'), S('menusPageNext'), S('menusCourseHeading'),
  S('refsKicker'), S('refsTitle'), T('refsBody'),
  S('eventsKicker'), S('eventsTitle'),
  S('orderKicker'), S('orderTitle'), T('orderBody'),
]

/** Order form labels + the thank-you panel. */
export const FORM_FIELDS: CopyFieldDef[] = [
  S('thanksTitle'), T('thanksBody'), S('thanksAgain'),
  S('fName'), S('fPhone'), S('fEmail'), S('fService'), S('fGuests'),
  S('fMenu'), S('fCustomMenu'), S('fNotes'), S('fSubmit'), T('fNote'),
]

/** Maps each singleton content type to the Copy fields it carries. */
export const COPY_SINGLETONS = [
  { type: TYPE.generalCopy, name: 'General copy', fields: GENERAL_FIELDS },
  { type: TYPE.sectionCopy, name: 'Section copy', fields: SECTION_FIELDS },
  { type: TYPE.formCopy, name: 'Form copy', fields: FORM_FIELDS },
] as const

/**
 * `serviceOptions` is a localized list of short strings; it lives on the
 * Form copy singleton but is handled separately from the scalar fields.
 */
export const SERVICE_OPTIONS_FIELD = 'serviceOptions' as const

/**
 * Image-list fields on the Section copy singleton: the References gallery and
 * the "More from our kitchen" (Instagram) images are picked here, alongside the
 * section text — rather than as separate entries. Each is a "Media, many files"
 * field (array of Asset links). Alt text comes from each asset's title.
 */
export const GALLERY_FIELD = 'referencesImages' as const
export const INSTAGRAM_FIELD = 'instagramImages' as const

/** Deprecated content types removed by cf:setup (superseded by the fields above). */
export const DEPRECATED_TYPES = ['galleryImage', 'instagramPhoto'] as const
