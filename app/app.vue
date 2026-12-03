<script setup lang="ts">
const { hydrate, lang } = useSiteContent()

// Pull all site copy + content from Contentful (via the cached server route).
// Falls back to the bundled content in shared/siteContent.ts when Contentful
// is not configured or unreachable, so the page always renders.
const { data: content } = await useFetch('/api/content', { key: 'site-content' })
hydrate(content.value)
watch(content, (c) => hydrate(c))

useHead({
  title: 'Halilo Catering',
  meta: [
    {
      name: 'description',
      content: 'Full catering, food delivery and desserts for special events.',
    },
  ],
  htmlAttrs: { lang: computed(() => (lang.value === 'si' ? 'sl' : 'en')) },
})
</script>

<template>
  <UApp>
    <div>
      <SiteHeader />
      <main>
        <NuxtPage />
      </main>
      <SiteFooter />
    </div>
  </UApp>
</template>
