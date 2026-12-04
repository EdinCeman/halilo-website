/**
 * Replaces the menu entries in Contentful with the current fallback menus
 * (shared/siteContent.ts) — deletes the existing menu entries, creates the new
 * ones, and refreshes the menus-section copy (kicker/title/body) on sectionCopy.
 * Other content (services, testimonials, images, etc.) is left untouched.
 *
 * Run with:  pnpm cf:menus
 */
import 'dotenv/config'
import { connect } from './_client'
import { copy } from '../shared/siteContent'
import { LOCALE_DEFAULT as DEF, LOCALE_SL as SL, TYPE } from '../shared/contentfulModel'

function both(en: unknown, si?: unknown) {
  const o: Record<string, unknown> = {}
  if (en != null && en !== '') o[DEF] = en
  if (si != null && si !== '') o[SL] = si
  return o
}
const one = (v: unknown) => (v != null && v !== '' ? { [DEF]: v } : {})

type Fields = Record<string, Record<string, unknown>>
function clean(f: Fields): Fields {
  for (const k of Object.keys(f)) if (!f[k] || Object.keys(f[k]).length === 0) delete f[k]
  return f
}

async function run() {
  const env = await connect()

  console.log('Removing existing menu entries...')
  const existing = await env.getEntries({ content_type: TYPE.menu, limit: 500 })
  for (const e of existing.items) {
    try {
      await e.unpublish()
    } catch {
      /* already a draft */
    }
    await e.delete()
    console.log(`  deleted ${e.sys.id}`)
  }

  console.log('Creating menu themes...')
  for (let i = 0; i < copy.en.menus.length; i++) {
    const a = copy.en.menus[i]
    const b = copy.si.menus[i]
    const id = `menu-${a.slug ?? i}`
    const entry = await env.createEntryWithId(TYPE.menu, id, {
      fields: clean({
        slug: one(a.slug),
        title: both(a.title, b?.title),
        subtitle: both(a.subtitle, b?.subtitle),
        description: both(a.description, b?.description),
        courses: both(a.courses, b?.courses),
        tags: both(a.tags, b?.tags),
        order: one(i),
      }),
    })
    await entry.publish()
    console.log(`  published ${id}`)
  }

  console.log('Updating menus-section copy...')
  let sc = await env.getEntry(TYPE.sectionCopy)
  sc.fields.menusKicker = both(copy.en.menusKicker, copy.si.menusKicker)
  sc.fields.menusTitle = both(copy.en.menusTitle, copy.si.menusTitle)
  sc.fields.menusBody = both(copy.en.menusBody, copy.si.menusBody)
  sc = await sc.update()
  await sc.publish()
  console.log('  sectionCopy menus copy updated')

  console.log('\nMenus reworked in Contentful.\n')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
