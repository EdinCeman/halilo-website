import { createClient } from 'contentful'
import type { Copy, Lang, Service, Step, EventItem, Quote, Menu } from '~~/shared/siteContent'
import {
  LOCALE_DEFAULT,
  LOCALE_BY_LANG,
  TYPE,
  COPY_SINGLETONS,
  SERVICE_OPTIONS_FIELD,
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
    }
  }

  // --- Collections (ordered by the `order` field) ---
  const collection = (type: string) =>
    client.withAllLocales.getEntries({ content_type: type, order: ['fields.order'] as any, limit: 200 })

  const [services, steps, events, testimonials, menus, galleryImgs, instaPhotos] = await Promise.all([
    collection(TYPE.service),
    collection(TYPE.step),
    collection(TYPE.event),
    collection(TYPE.testimonial),
    collection(TYPE.menu),
    collection(TYPE.galleryImage),
    collection(TYPE.instagramPhoto),
  ])

  const assetUrl = (field: LocalizedField, code: string): string => {
    const img = loc<any>(field, code)
    const fileField = img?.fields?.file
    if (!fileField) return ''
    // The linked asset's `file` may be locale-keyed (all-locales fetch) or flat.
    const file = fileField.url ? fileField : loc<any>(fileField, code)
    const u = file?.url
    if (!u) return ''
    return u.startsWith('//') ? `https:${u}` : u
  }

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

    const toPhotos = (res: any) =>
      res.items
        .map((it: any) => ({ src: assetUrl(it.fields.image, code), alt: loc<string>(it.fields.alt, code) ?? '' }))
        .filter((p: { src: string }) => p.src)
    const galleryItems = toPhotos(galleryImgs)
    if (galleryItems.length) assign(lang, 'gallery', galleryItems)
    const instaItems = toPhotos(instaPhotos)
    if (instaItems.length) assign(lang, 'instagram', instaItems)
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
