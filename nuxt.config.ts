import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  runtimeConfig: {
    public: {
      // Canonical production origin (no trailing slash). Override per-env with
      // NUXT_PUBLIC_SITE_URL (e.g. when a custom domain is added).
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://halilo-website.vercel.app',
    },
  },
  fonts: {
    // Only the weights/styles actually used in the UI (400/600/700, no italics).
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [400, 600, 700] },
      { name: 'Lora', provider: 'google', weights: [400, 600, 700], styles: ['normal'] },
      { name: 'Cinzel', provider: 'google', weights: [400, 600, 700] },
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
