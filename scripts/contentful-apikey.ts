/**
 * Ensures a Content Delivery API key exists on the space and writes its token
 * (and the space ID) into .env. Run with: pnpm tsx scripts/contentful-apikey.ts
 */
import 'dotenv/config'
import fs from 'node:fs'
import path from 'node:path'
import contentfulManagement from 'contentful-management'

const { createClient } = contentfulManagement as unknown as {
  createClient: (opts: { accessToken: string }) => any
}

function setVar(src: string, key: string, val: string): string {
  const re = new RegExp(`^${key}=.*$`, 'm')
  return re.test(src) ? src.replace(re, `${key}=${val}`) : `${src.trimEnd()}\n${key}=${val}\n`
}

async function run() {
  const token = process.env.CONTENTFUL_MANAGEMENT_TOKEN
  const spaceId = process.env.CONTENTFUL_SPACE_ID
  if (!token || !spaceId) {
    console.error('Need CONTENTFUL_MANAGEMENT_TOKEN and CONTENTFUL_SPACE_ID in .env')
    process.exit(1)
  }

  const client = createClient({ accessToken: token })
  const space = await client.getSpace(spaceId)

  const keys = await space.getApiKeys()
  let apiKey = keys.items.find((k: any) => k.name === 'Website (Nuxt)') || keys.items[0]
  if (apiKey) {
    console.log(`Reusing existing delivery key: ${apiKey.name}`)
  } else {
    console.log('Creating delivery API key "Website (Nuxt)"...')
    apiKey = await space.createApiKey({ name: 'Website (Nuxt)' })
  }
  const deliveryToken = apiKey.accessToken as string

  const envPath = path.resolve(process.cwd(), '.env')
  let env = fs.readFileSync(envPath, 'utf8')
  env = setVar(env, 'CONTENTFUL_SPACE_ID', spaceId)
  env = setVar(env, 'CONTENTFUL_DELIVERY_TOKEN', deliveryToken)
  fs.writeFileSync(envPath, env)
  console.log('.env updated with a valid delivery token.')
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
