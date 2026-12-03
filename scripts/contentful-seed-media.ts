/**
 * Uploads the gallery / Instagram images to Contentful as assets, creates the
 * galleryImage + instagramPhoto entries, and updates the (renamed) course
 * heading field. Targeted — it does NOT touch the other copy/menus entries, so
 * manual edits in Contentful are preserved.
 *
 * Run AFTER cf:setup, with:  pnpm cf:media
 */
import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { connect } from './_client'
import { copy } from '../shared/siteContent'
import { LOCALE_DEFAULT as DEF, LOCALE_SL as SL, TYPE } from '../shared/contentfulModel'

const PUBLIC = path.resolve(process.cwd(), 'public')

// The five source images, each uploaded once with a stable asset id.
const ASSET_ID_BY_SRC: Record<string, { id: string; title: string }> = {
  '/design/poolside-corner.webp': { id: 'photo-poolside', title: 'Poolside food corner' },
  '/design/plated-service.webp': { id: 'photo-plated', title: 'Plated service' },
  '/design/dessert-table.webp': { id: 'photo-dessert', title: 'Dessert table' },
  '/design/grill-station.webp': { id: 'photo-grill', title: 'Grill station' },
  '/design/buffet-setup.webp': { id: 'photo-buffet', title: 'Buffet setup' },
}

function both(en: unknown, si?: unknown) {
  const o: Record<string, unknown> = {}
  if (en != null && en !== '') o[DEF] = en
  if (si != null && si !== '') o[SL] = si
  return o
}
const assetLink = (id: string) => ({ [DEF]: { sys: { type: 'Link', linkType: 'Asset', id } } })

async function upsertAsset(env: any, id: string, relPath: string, title: string) {
  try {
    return await env.getAsset(id)
  } catch {
    /* not there yet */
  }
  const abs = path.join(PUBLIC, relPath)
  const upload = await env.createUpload({ file: fs.readFileSync(abs) })
  let asset = await env.createAssetWithId(id, {
    fields: {
      title: { [DEF]: title },
      file: {
        [DEF]: {
          contentType: 'image/webp',
          fileName: path.basename(relPath),
          uploadFrom: { sys: { type: 'Link', linkType: 'Upload', id: upload.sys.id } },
        },
      },
    },
  })
  asset = await asset.processForAllLocales()
  await asset.publish()
  console.log(`  uploaded asset ${id}`)
  return asset
}

async function upsertEntry(env: any, ctId: string, id: string, fields: any) {
  let e: any = null
  try {
    e = await env.getEntry(id)
  } catch {
    /* create */
  }
  if (e) {
    e.fields = fields
    e = await e.update()
  } else {
    e = await env.createEntryWithId(ctId, id, { fields })
  }
  await e.publish()
  console.log(`  published ${ctId}/${id}`)
}

async function run() {
  const env = await connect()

  console.log('Uploading image assets...')
  for (const [src, meta] of Object.entries(ASSET_ID_BY_SRC)) {
    await upsertAsset(env, meta.id, src, meta.title)
  }

  console.log('Creating gallery images...')
  for (let i = 0; i < copy.en.gallery.length; i++) {
    const en = copy.en.gallery[i]
    const si = copy.si.gallery[i]
    const asset = ASSET_ID_BY_SRC[en.src]
    if (!asset) continue
    await upsertEntry(env, TYPE.galleryImage, `gallery-${i}`, {
      alt: both(en.alt, si?.alt),
      image: assetLink(asset.id),
      order: { [DEF]: i },
    })
  }

  console.log('Creating Instagram photos...')
  for (let i = 0; i < copy.en.instagram.length; i++) {
    const en = copy.en.instagram[i]
    const si = copy.si.instagram[i]
    const asset = ASSET_ID_BY_SRC[en.src]
    if (!asset) continue
    await upsertEntry(env, TYPE.instagramPhoto, `instagram-${i}`, {
      alt: both(en.alt, si?.alt),
      image: assetLink(asset.id),
      order: { [DEF]: i },
    })
  }

  console.log('Updating renamed course heading...')
  try {
    let sc = await env.getEntry(TYPE.sectionCopy)
    sc.fields.menusCourseHeading = both(copy.en.menusCourseHeading, copy.si.menusCourseHeading)
    sc = await sc.update()
    await sc.publish()
    console.log('  sectionCopy.menusCourseHeading updated')
  } catch (e: any) {
    console.warn('  skipped course heading update:', e?.message)
  }

  console.log('\nMedia seed complete.\n')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
