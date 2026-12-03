import { createClient } from 'contentful'
import type { Copy, Lang, Service, Step, EventItem, Quote, Menu } from '~~/shared/siteContent'
import {
  LOCALE_DEFAULT,
  LOCALE_BY_LANG,
  TYPE,
  COPY_SINGLETONS,
  SERVICE_OPTIONS_FIELD,
  GALLERY_FIELD,
  INSTAGRAM_FIELD,
} from '~~/shared/contentfulModel'

export type SiteContent = Partial<Record<Lang, Partial<Copy>>>

const LANGS: Lang[] = ['en', 'si']

// With `locale: '*'` each field value is an object keyed by locale code.
// Non-localized fields only carry the default locale, so we fall back to it.
type LocalizedField = Record<string, unknown> | undefined
function loc<T = unknown>(field: LocalizedField, code: string): T | undefined {
  if (!field || typeof field !== 'object') return undefined
  const v = (field as Record<string, unknown>)[code]
  return (v !== undefined ? v : (field as Record<string, unknown>)[LOCALE_DEFAULT]) as T | undefined
}

function getClient() {
  const space = process.env.CONTENTFUL_SPACE_ID
  const deliveryToken = process.env.CONTENTFUL_DELIVERY_TOKEN
  const environment = process.env.CONTENTFUL_ENVIRONMENT || 'master'
  if (!space || !deliveryToken) return null
  return createClient({ space, accessToken: deliveryToken, environment })
}

async function loadSiteContent(): Promise<SiteContent | null> {
  const client = getClient()
  if (!client) return null

  const out: SiteContent = { en: {}, si: {} }
  const assign = <K extends keyof Copy>(lang: Lang, key: K, value: Copy[K] | undefined) => {
    if (value !== undefined && value !== null) (out[lang] as Copy)[key] = value
  }

  // Resolve a Contentful asset (as returned with all locales) to a URL / alt.
  const urlFromAsset = (asset: any, code: string): string => {
    const fileField = asset?.fields?.file
    if (!fileField) return ''
    // The asset's `file` may be locale-keyed (all-locales fetch) or flat.
    const file = fileField.url ? fileField : loc<any>(fileField, code)
    const u = file?.url
    return u ? (u.startsWith('//') ? `https:${u}` : u) : ''
  }
  const altFromAsset = (asset: any, code: string): string => {
    const t = asset?.fields?.title
    if (!t) return ''
    return typeof t === 'string' ? t : loc<string>(t, code) ?? ''
  }
  const assetUrl = (field: LocalizedField, code: string): string => urlFromAsset(loc<any>(field, code), code)
  // A "Media, many" field → array of { src, alt }.
  const toPhotos = (arrField: LocalizedField, code: string) =>
    (loc<any[]>(arrField, code) ?? [])
      .map((a) => ({ src: urlFromAsset(a, code), alt: altFromAsset(a, code) }))
      .filter((p) => p.src)

  // --- Copy singletons (nav/section/form) ---
  for (const group of COPY_SINGLETONS) {
    const res = await client.withAllLocales.getEntries({ content_type: group.type, limit: 1 })
    const fields = (res.items[0]?.fields ?? {}) as Record<string, LocalizedField>
    for (const lang of LANGS) {
      const code = LOCALE_BY_LANG[lang]
      for (const def of group.fields) {
        assign(lang, def.key, loc<string>(fields[def.key], code))
      }
      if (group.type === TYPE.formCopy) {
        assign(lang, 'serviceOptions', loc<string[]>(fields[SERVICE_OPTIONS_FIELD], code))
      }
      if (group.type === TYPE.sectionCopy) {
        const g = toPhotos(fields[GALLERY_FIELD], code)
        if (g.length) assign(lang, 'gallery', g)
        const ig = toPhotos(fields[INSTAGRAM_FIELD], code)
        if (ig.length) assign(lang, 'instagram', ig)
      }
    }
  }

  // --- Collections (ordered by the `order` field) ---
  const collection = (type: string) =>
    client.withAllLocales.getEntries({ content_type: type, order: ['fields.order'] as any, limit: 200 })

  const [services, steps, events, testimonials, menus] = await Promise.all([
    collection(TYPE.service),
    collection(TYPE.step),
    collection(TYPE.event),
    collection(TYPE.testimonial),
    collection(TYPE.menu),
  ])

  for (const lang of LANGS) {
    const code = LOCALE_BY_LANG[lang]

    const serviceItems: Service[] = services.items.map((it: any) => ({
      no: loc<string>(it.fields.number, code) ?? '',
      title: loc<string>(it.fields.title, code) ?? '',
      body: loc<string>(it.fields.body, code) ?? '',
      points: loc<string[]>(it.fields.points, code) ?? [],
    }))
    if (serviceItems.length) assign(lang, 'services', serviceItems)

    const stepItems: Step[] = steps.items.map((it: any) => ({
      no: loc<string>(it.fields.number, code) ?? '',
      title: loc<string>(it.fields.title, code) ?? '',
      body: loc<string>(it.fields.body, code) ?? '',
    }))
    if (stepItems.length) assign(lang, 'steps', stepItems)

    const eventItems: EventItem[] = events.items.map((it: any) => ({
      title: loc<string>(it.fields.title, code) ?? '',
      body: loc<string>(it.fields.body, code) ?? '',
    }))
    if (eventItems.length) assign(lang, 'events', eventItems)

    const quoteItems: Quote[] = testimonials.items.map((it: any) => ({
      text: loc<string>(it.fields.text, code) ?? '',
      who: loc<string>(it.fields.who, code) ?? '',
    }))
    if (quoteItems.length) assign(lang, 'quotes', quoteItems)

    const menuItems: Menu[] = menus.items.map((it: any) => {
      const imageUrl = assetUrl(it.fields.image, code)
      const menu: Menu = {
        slug: loc<string>(it.fields.slug, code),
        title: loc<string>(it.fields.title, code) ?? '',
        subtitle: loc<string>(it.fields.subtitle, code),
        description: loc<string>(it.fields.description, code) ?? '',
        courses: loc<string[]>(it.fields.courses, code) ?? [],
        tags: loc<string[]>(it.fields.tags, code),
      }
      if (imageUrl) menu.image = imageUrl
      return menu
    })
    if (menuItems.length) assign(lang, 'menus', menuItems)
  }

  return out
}

// Server-side cache so we don't hit the Contentful CDA on every request.
export const fetchSiteContent = defineCachedFunction(loadSiteContent, {
  name: 'contentful-site-content',
  maxAge: 60 * 5,
  swr: true,
  staleMaxAge: 60 * 60,
  getKey: () => 'site-content',
})
