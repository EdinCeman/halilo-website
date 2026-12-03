/**
 * Creates (or updates) the Contentful content model for the Halilo site:
 *   - adds the Slovenian (sl) locale
 *   - creates the copy singletons + content collections, then publishes them
 *
 * Idempotent: safe to run repeatedly. Run with:  pnpm cf:setup
 */
import { connect } from './_client'
import {
  LOCALE_DEFAULT,
  LOCALE_SL,
  TYPE,
  COPY_SINGLETONS,
  SERVICE_OPTIONS_FIELD,
  GALLERY_FIELD,
  INSTAGRAM_FIELD,
  DEPRECATED_TYPES,
} from '../shared/contentfulModel'

type FieldOpts = { localized?: boolean; required?: boolean }

function label(id: string): string {
  return id
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (c) => c.toUpperCase())
    .trim()
}

const sym = (id: string, o: FieldOpts = {}) => ({
  id, name: label(id), type: 'Symbol', localized: o.localized ?? true, required: o.required ?? false,
})
const txt = (id: string, o: FieldOpts = {}) => ({
  id, name: label(id), type: 'Text', localized: o.localized ?? true, required: o.required ?? false,
})
const list = (id: string, o: FieldOpts = {}) => ({
  id, name: label(id), type: 'Array', localized: o.localized ?? true, items: { type: 'Symbol' },
})
const int = (id: string) => ({ id, name: label(id), type: 'Integer', localized: false })
const assetLink = (id: string, o: FieldOpts = {}) => ({
  id, name: label(id), type: 'Link', linkType: 'Asset', localized: o.localized ?? true, required: o.required ?? false,
})
const assetArray = (id: string, o: FieldOpts = {}) => ({
  id, name: label(id), type: 'Array', localized: o.localized ?? false, items: { type: 'Link', linkType: 'Asset' },
})

const contentTypes = [
  // --- Copy singletons ---
  ...COPY_SINGLETONS.map((g) => ({
    id: g.type,
    name: g.name,
    displayField: 'internalName',
    fields: [
      sym('internalName', { localized: false }),
      ...g.fields.map((f) => (f.type === 'Text' ? txt(f.key) : sym(f.key))),
      ...(g.type === TYPE.formCopy ? [list(SERVICE_OPTIONS_FIELD)] : []),
      ...(g.type === TYPE.sectionCopy
        ? [assetArray(GALLERY_FIELD), assetArray(INSTAGRAM_FIELD)]
        : []),
    ],
  })),
  // --- Collections ---
  {
    id: TYPE.service, name: 'Service', displayField: 'title',
    fields: [sym('number', { localized: false }), sym('title', { required: true }), txt('body'), list('points'), int('order')],
  },
  {
    id: TYPE.step, name: 'Step', displayField: 'title',
    fields: [sym('number', { localized: false }), sym('title', { required: true }), txt('body'), int('order')],
  },
  {
    id: TYPE.event, name: 'Event', displayField: 'title',
    fields: [sym('title', { required: true }), txt('body'), int('order')],
  },
  {
    id: TYPE.testimonial, name: 'Testimonial', displayField: 'who',
    fields: [txt('text'), sym('who'), int('order')],
  },
  {
    id: TYPE.menu, name: 'Menu', displayField: 'title',
    fields: [
      sym('slug', { localized: false }), sym('title', { required: true }), sym('subtitle'),
      txt('description'), list('courses'), list('tags'), assetLink('image'), int('order'),
    ],
  },
]

async function run() {
  const env = await connect()

  // --- Remove deprecated content types (now folded into sectionCopy fields) ---
  for (const id of DEPRECATED_TYPES) {
    let ct: any = null
    try {
      ct = await env.getContentType(id)
    } catch {
      ct = null
    }
    if (!ct) continue
    const entries = await env.getEntries({ content_type: id, limit: 200 })
    for (const e of entries.items) {
      try {
        await e.unpublish()
      } catch {
        /* already a draft */
      }
      await e.delete()
    }
    try {
      await ct.unpublish()
    } catch {
      /* already a draft */
    }
    await ct.delete()
    console.log(`Removed deprecated content type: ${id}`)
  }

  // --- Locales ---
  const locales = await env.getLocales()
  const defaultLocale = locales.items.find((l) => l.default)
  if (defaultLocale?.code !== LOCALE_DEFAULT) {
    console.error(
      `\nDefault locale is "${defaultLocale?.code}", but this project expects "${LOCALE_DEFAULT}".\n` +
        `Create the space with "English (United States)" as the default locale, or change\n` +
        `LOCALE_DEFAULT in shared/contentfulModel.ts to match.\n`,
    )
    process.exit(1)
  }
  if (!locales.items.find((l) => l.code === LOCALE_SL)) {
    await env.createLocale({ name: 'Slovenian', code: LOCALE_SL } as any)
    console.log(`Created locale "${LOCALE_SL}".`)
  } else {
    console.log(`Locale "${LOCALE_SL}" already exists.`)
  }

  // --- Content types ---
  for (const def of contentTypes) {
    let ct: any = null
    try {
      ct = await env.getContentType(def.id)
    } catch {
      ct = null
    }
    if (ct) {
      ct.name = def.name
      ct.displayField = def.displayField
      ct.fields = def.fields as any
      ct = await ct.update()
    } else {
      ct = await env.createContentTypeWithId(def.id, {
        name: def.name,
        displayField: def.displayField,
        fields: def.fields as any,
      })
    }
    await ct.publish()
    console.log(`Published content type: ${def.id}`)
  }

  console.log('\nContent model ready. Next: pnpm cf:seed\n')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
