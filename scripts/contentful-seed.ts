/**
 * Imports the bundled site content (shared/siteContent.ts) into Contentful as
 * published entries, in both locales. Idempotent: re-running overwrites the
 * same entries (stable IDs), so it's safe to re-seed after content edits in code.
 *
 * Run AFTER cf:setup, with:  pnpm cf:seed
 */
import { connect } from './_client'
import { copy } from '../shared/siteContent'
import {
  LOCALE_DEFAULT as DEF,
  LOCALE_SL as SL,
  TYPE,
  COPY_SINGLETONS,
  SERVICE_OPTIONS_FIELD,
} from '../shared/contentfulModel'

// Build a localized field value, skipping empty locales.
function both(en: unknown, si?: unknown): Record<string, unknown> {
  const o: Record<string, unknown> = {}
  if (en !== undefined && en !== null) o[DEF] = en
  if (si !== undefined && si !== null) o[SL] = si
  return o
}
const one = (v: unknown) => (v !== undefined && v !== null ? { [DEF]: v } : {})

type Fields = Record<string, Record<string, unknown>>
function clean(fields: Fields): Fields {
  for (const k of Object.keys(fields)) {
    if (!fields[k] || Object.keys(fields[k]).length === 0) delete fields[k]
  }
  return fields
}

async function upsertEntry(env: any, contentTypeId: string, id: string, fields: Fields) {
  const cleaned = clean(fields)
  let entry: any = null
  try {
    entry = await env.getEntry(id)
  } catch {
    entry = null
  }
  if (entry) {
    entry.fields = cleaned
    entry = await entry.update()
  } else {
    entry = await env.createEntryWithId(contentTypeId, id, { fields: cleaned })
  }
  await entry.publish()
  console.log(`  published ${contentTypeId}/${id}`)
}

async function run() {
  const env = await connect()
  const en = copy.en
  const si = copy.si

  // --- Copy singletons ---
  console.log('Seeding copy singletons...')
  for (const g of COPY_SINGLETONS) {
    const fields: Fields = { internalName: one(g.name) }
    for (const f of g.fields) {
      fields[f.key] = both((en as any)[f.key], (si as any)[f.key])
    }
    if (g.type === TYPE.formCopy) {
      fields[SERVICE_OPTIONS_FIELD] = both(en.serviceOptions, si.serviceOptions)
    }
    await upsertEntry(env, g.type, g.type, fields)
  }

  // --- Services ---
  console.log('Seeding services...')
  for (let i = 0; i < en.services.length; i++) {
    const a = en.services[i]
    const b = si.services[i]
    await upsertEntry(env, TYPE.service, `service-${i}`, {
      number: one(a.no),
      title: both(a.title, b?.title),
      body: both(a.body, b?.body),
      points: both(a.points, b?.points),
      order: one(i),
    })
  }

  // --- Steps ---
  console.log('Seeding steps...')
  for (let i = 0; i < en.steps.length; i++) {
    const a = en.steps[i]
    const b = si.steps[i]
    await upsertEntry(env, TYPE.step, `step-${i}`, {
      number: one(a.no),
      title: both(a.title, b?.title),
      body: both(a.body, b?.body),
      order: one(i),
    })
  }

  // --- Events ---
  console.log('Seeding events...')
  for (let i = 0; i < en.events.length; i++) {
    const a = en.events[i]
    const b = si.events[i]
    await upsertEntry(env, TYPE.event, `event-${i}`, {
      title: both(a.title, b?.title),
      body: both(a.body, b?.body),
      order: one(i),
    })
  }

  // --- Testimonials (quotes) ---
  console.log('Seeding testimonials...')
  for (let i = 0; i < en.quotes.length; i++) {
    const a = en.quotes[i]
    const b = si.quotes[i]
    await upsertEntry(env, TYPE.testimonial, `testimonial-${i}`, {
      text: both(a.text, b?.text),
      who: both(a.who, b?.who),
      order: one(i),
    })
  }

  // --- Menus ---
  console.log('Seeding menus...')
  for (let i = 0; i < en.menus.length; i++) {
    const a = en.menus[i]
    const b = si.menus[i]
    await upsertEntry(env, TYPE.menu, `menu-${a.slug ?? i}`, {
      slug: one(a.slug),
      title: both(a.title, b?.title),
      subtitle: both(a.subtitle, b?.subtitle),
      description: both(a.description, b?.description),
      courses: both(a.courses, b?.courses),
      tags: both(a.tags, b?.tags),
      order: one(i),
    })
  }

  console.log('\nSeed complete. Content is published in Contentful.\n')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
