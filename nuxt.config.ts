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
  // No separate _payload.json files — avoids 404s on prerendered-route prefetch
  // and keeps client navigation self-contained for this small content site.
  experimental: {
    payloadExtraction: false,
  },
  runtimeConfig: {
    public: {
      // Canonical production origin (no trailing slash). Override per-env with
      // NUXT_PUBLIC_SITE_URL if the domain changes.
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://halilo.si',
    },
  },
  fonts: {
    // Only the weights/styles actually used in the UI (400/600/700, no italics).
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [400, 600, 700] },
      { name: 'Lora', provider: 'google', weights: [400, 600, 700], styles: ['normal', 'italic'] },
      { name: 'Cinzel', provider: 'google', weights: [400, 600, 700] },
    ],
  },
  nitro: {
    // Pre-compress built assets (brotli + gzip) so the server can serve them
    // compressed — big transfer-size win for CSS/JS.
    compressPublicAssets: { gzip: true, brotli: true },
  },
  routeRules: {
    // Home: ISR on Vercel — cached static-fast at the edge, revalidated every
    // 5 minutes so Contentful edits appear without a redeploy.
    '/': { isr: 60 * 5 },
    // Legal pages are static content — prerender them at build time.
    '/privacy': { prerender: true },
    '/cookies': { prerender: true },
    '/terms': { prerender: true },
    '/imprint': { prerender: true },
    // Cache the aggregated Contentful content; serve stale while revalidating.
    '/api/content': {
      cache: {
        maxAge: 60 * 5,
        swr: true,
        staleMaxAge: 60 * 60,
      },
    },
  },
})
