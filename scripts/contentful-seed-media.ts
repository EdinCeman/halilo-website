/**
 * Uploads the gallery / Instagram images to Contentful as assets and sets them
 * on the Section copy singleton's image-list fields (referencesImages,
 * instagramImages), plus the renamed course heading. Targeted — it does not
 * recreate the other copy/menu entries, so manual edits are preserved.
 *
 * Run AFTER cf:setup, with:  pnpm cf:media
 */
import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import { connect } from './_client'
import { copy } from '../shared/siteContent'
import {
  LOCALE_DEFAULT as DEF,
  LOCALE_SL as SL,
  TYPE,
  GALLERY_FIELD,
  INSTAGRAM_FIELD,
} from '../shared/contentfulModel'

const PUBLIC = path.resolve(process.cwd(), 'public')

// The five source images, each uploaded once with a stable asset id. The alt
// text on the site comes from each asset's title.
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
const assetRef = (id: string) => ({ sys: { type: 'Link', linkType: 'Asset', id } })

function linksFor(photos: { src: string }[]) {
  return photos
    .map((p) => ASSET_ID_BY_SRC[p.src])
    .filter((a): a is { id: string; title: string } => Boolean(a))
    .map((a) => assetRef(a.id))
}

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

async function run() {
  const env = await connect()

  console.log('Uploading image assets...')
  for (const [src, meta] of Object.entries(ASSET_ID_BY_SRC)) {
    await upsertAsset(env, meta.id, src, meta.title)
  }

  console.log('Setting images + heading on the Section copy entry...')
  let sc = await env.getEntry(TYPE.sectionCopy)
  sc.fields[GALLERY_FIELD] = { [DEF]: linksFor(copy.en.gallery) }
  sc.fields[INSTAGRAM_FIELD] = { [DEF]: linksFor(copy.en.instagram) }
  sc.fields.menusCourseHeading = both(copy.en.menusCourseHeading, copy.si.menusCourseHeading)
  sc = await sc.update()
  await sc.publish()
  console.log('  sectionCopy updated: referencesImages, instagramImages, menusCourseHeading')

  console.log('\nMedia seed complete.\n')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
