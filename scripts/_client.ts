import 'dotenv/config'
import contentfulManagement from 'contentful-management'

const { createClient } = contentfulManagement as unknown as {
  createClient: (opts: { accessToken: string }) => any
}

/** Connects to the Contentful environment using the management token. */
export async function connect() {
  const spaceId = process.env.CONTENTFUL_SPACE_ID
  const token = process.env.CONTENTFUL_MANAGEMENT_TOKEN
  const environmentId = process.env.CONTENTFUL_ENVIRONMENT || 'master'

  if (!spaceId || !token) {
    console.error(
      '\nMissing credentials. Set these in .env first:\n' +
        '  CONTENTFUL_SPACE_ID=...\n' +
        '  CONTENTFUL_MANAGEMENT_TOKEN=...   (Settings → API keys → Content management tokens)\n',
    )
    process.exit(1)
  }

  const client = createClient({ accessToken: token })
  const space = await client.getSpace(spaceId)
  const env = await space.getEnvironment(environmentId)
  console.log(`Connected to space ${spaceId}, environment "${environmentId}".`)
  return env
}
