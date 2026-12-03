<script setup lang="ts">
import { business } from '~~/shared/business'

const { hydrate, lang } = useSiteContent()
const route = useRoute()
const siteUrl = (useRuntimeConfig().public.siteUrl as string).replace(/\/+$/, '')

// Pull all site copy + content from Contentful (via the cached server route).
// Falls back to the bundled content in shared/siteContent.ts when Contentful
// is not configured or unreachable, so the page always renders.
const { data: content } = await useFetch('/api/content', { key: 'site-content' })
hydrate(content.value)
watch(content, (c) => hydrate(c))

// --- SEO copy (bilingual) ---
const seo = computed(() =>
  lang.value === 'si'
    ? {
        title: 'Halilo Catering — za vaše posebne dogodke',
        description:
          'Catering za dogodke po Sloveniji: plated večerje, bifeji, žar v živo, dostava hrane in sladke mize. Kuhamo na mestu dogodka. Predlog menija in cena v enem delovnem dnevu.',
      }
    : {
        title: 'Halilo Catering — for your special events',
        description:
          'Full-service event catering across Slovenia: plated dinners, buffets, live grill stations, food delivery and dessert tables, cooked on site. Menu proposal and quote within one working day.',
      },
)

const canonical = computed(() => siteUrl + route.path)
const ogImage = `${siteUrl}/og-image.jpg`

useHead({
  htmlAttrs: { lang: computed(() => (lang.value === 'si' ? 'sl' : 'en')) },
  link: [
    { rel: 'canonical', href: canonical },
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  ],
})

useSeoMeta({
  title: () => seo.value.title,
  description: () => seo.value.description,
  ogType: 'website',
  ogSiteName: 'Halilo Catering',
  ogTitle: () => seo.value.title,
  ogDescription: () => seo.value.description,
  ogUrl: () => canonical.value,
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Halilo Catering',
  ogLocale: () => (lang.value === 'si' ? 'sl_SI' : 'en_US'),
  ogLocaleAlternate: () => (lang.value === 'si' ? 'en_US' : 'sl_SI'),
  twitterCard: 'summary_large_image',
  twitterTitle: () => seo.value.title,
  twitterDescription: () => seo.value.description,
  twitterImage: ogImage,
  themeColor: '#0a0a09',
})

// --- Structured data: Caterer (LocalBusiness) for search + AI engines ---
const notPlaceholder = (v: string) => !!v && !v.startsWith('[')
const postalAddress: Record<string, string> = { '@type': 'PostalAddress', addressCountry: business.address.countryCode }
if (notPlaceholder(business.address.street)) postalAddress.streetAddress = business.address.street
if (notPlaceholder(business.address.postalCode)) postalAddress.postalCode = business.address.postalCode
if (notPlaceholder(business.address.city)) postalAddress.addressLocality = business.address.city
if (business.address.region) postalAddress.addressRegion = business.address.region

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Caterer',
  name: business.name,
  description: seo.value.description,
  url: siteUrl + '/',
  image: ogImage,
  logo: `${siteUrl}/design/logo.webp`,
  telephone: business.phone,
  email: business.email,
  priceRange: '€€',
  servesCuisine: ['Mediterranean', 'Adriatic', 'European'],
  areaServed: { '@type': 'Country', name: 'Slovenia' },
  address: postalAddress,
  sameAs: [business.social.instagram, business.social.facebook],
}

useHead({
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd) },
  ],
})
</script>

<template>
  <div>
    <SiteHeader />
    <main>
      <NuxtPage />
    </main>
    <SiteFooter />
    <CookieNotice />
  </div>
</template>
