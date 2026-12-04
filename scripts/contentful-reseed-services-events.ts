/**
 * Replaces the service + event entries in Contentful with the current fallback
 * data (shared/siteContent.ts), and refreshes the services-section title and the
 * form's service options. Other content is left untouched.
 *
 * Run with:  pnpm cf:se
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

async function deleteAll(env: any, type: string) {
  const res = await env.getEntries({ content_type: type, limit: 500 })
  for (const e of res.items) {
    try {
      await e.unpublish()
    } catch {
      /* draft */
    }
    await e.delete()
    console.log(`  deleted ${e.sys.id}`)
  }
}

async function createAndPublish(env: any, type: string, id: string, fields: Fields) {
  const entry = await env.createEntryWithId(type, id, { fields: clean(fields) })
  await entry.publish()
  console.log(`  published ${id}`)
}

async function run() {
  const env = await connect()

  console.log('Reseeding services...')
  await deleteAll(env, TYPE.service)
  for (let i = 0; i < copy.en.services.length; i++) {
    const a = copy.en.services[i]
    const b = copy.si.services[i]
    await createAndPublish(env, TYPE.service, `service-${i}`, {
      number: one(a.no),
      title: both(a.title, b?.title),
      body: both(a.body, b?.body),
      points: both(a.points, b?.points),
      order: one(i),
    })
  }

  console.log('Reseeding events...')
  await deleteAll(env, TYPE.event)
  for (let i = 0; i < copy.en.events.length; i++) {
    const a = copy.en.events[i]
    const b = copy.si.events[i]
    await createAndPublish(env, TYPE.event, `event-${i}`, {
      title: both(a.title, b?.title),
      body: both(a.body, b?.body),
      order: one(i),
    })
  }

  console.log('Updating services title + service options...')
  let sc = await env.getEntry(TYPE.sectionCopy)
  sc.fields.servicesTitle = both(copy.en.servicesTitle, copy.si.servicesTitle)
  sc = await sc.update()
  await sc.publish()

  let fc = await env.getEntry(TYPE.formCopy)
  fc.fields.serviceOptions = both(copy.en.serviceOptions, copy.si.serviceOptions)
  fc = await fc.update()
  await fc.publish()
  console.log('  copy updated')

  console.log('\nServices + events reworked in Contentful.\n')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
