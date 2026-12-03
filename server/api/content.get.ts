// Returns all site copy + content from Contentful, shaped as { en, si }.
// Returns null when Contentful is not configured or unreachable — the client
// then falls back to the bundled content in shared/siteContent.ts.
export default defineEventHandler(async () => {
  try {
    return await fetchSiteContent()
  } catch (err) {
    console.error('[api/content] Contentful fetch failed, using bundled fallback:', err)
    return null
  }
})
