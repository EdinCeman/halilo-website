// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxt/fonts', '@nuxt/image'],
  css: ['~/assets/css/main.css'],
  fonts: {
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [400, 500, 600, 700] },
      { name: 'Lora', provider: 'google', weights: [400, 500, 600, 700], styles: ['normal', 'italic'] },
      { name: 'Cinzel', provider: 'google', weights: [400, 500, 600, 700] },
    ],
  },
  routeRules: {
    // Cache the aggregated Contentful content at the edge; serve stale while
    // revalidating so published changes appear within a few minutes.
    '/api/content': {
      cache: {
        maxAge: 60 * 5,
        swr: true,
        staleMaxAge: 60 * 60,
      },
    },
  },
})
