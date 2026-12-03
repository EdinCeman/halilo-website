<script setup lang="ts">
import type { Quote } from '~/composables/useSiteContent'

interface GalleryItem {
  src: string
  alt?: string
}

interface Props {
  kicker?: string
  title?: string
  body?: string
  gallery?: GalleryItem[]
  quotes?: Quote[]
  quoteAutoplayMs?: number
}

const { t } = useSiteContent()

const props = withDefaults(defineProps<Props>(), {
  quoteAutoplayMs: 6000,
})

const kickerText = computed(() => props.kicker ?? t.value.refsKicker)
const titleText = computed(() => props.title ?? t.value.refsTitle)
const bodyText = computed(() => props.body ?? t.value.refsBody)

const defaultGallery: GalleryItem[] = [
  { src: '/design/poolside-corner.webp', alt: 'Poolside food corner' },
  { src: '/design/plated-service.webp', alt: 'Plated service' },
  { src: '/design/dessert-table.webp', alt: 'Dessert table' },
  { src: '/design/grill-station.webp', alt: 'Grill station' },
  { src: '/design/buffet-setup.webp', alt: 'Buffet setup' },
]

const galleryItems = computed<GalleryItem[]>(() => props.gallery ?? defaultGallery)
const quoteItems = computed<Quote[]>(() => props.quotes ?? t.value.quotes)

const lightboxSrc = ref<string | null>(null)
</script>

<template>
  <section id="references" class="bg-[#0d0d0c] text-[#f2efe9]" style="padding-block: clamp(64px, 9vw, 112px);">
    <div class="mx-auto" style="max-width: 1180px; padding-inline: clamp(20px, 5vw, 48px);">
      <SectionKicker :label="kickerText" tone="onDark" />
      <SectionHeading :text="titleText" size="lg" tone="onDark" class="mb-4" />
      <p class="mb-10 text-[#cdc8c0]" style="max-width: 52ch;">{{ bodyText }}</p>

      <div
        class="grid gap-[18px]"
        style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));"
      >
        <GalleryImage
          v-for="item in galleryItems"
          :key="item.src"
          :src="item.src"
          :alt="item.alt"
          @open="lightboxSrc = $event"
        />
      </div>

      <div class="mx-auto mt-14" style="max-width: 720px;">
        <Slideshow
          :items="quoteItems"
          tone="onDark"
          :autoplay-ms="quoteAutoplayMs"
          :key-by="(q) => q.who"
        >
          <template #default="{ item }">
            <div class="px-2 pb-2">
              <QuoteCard :quote="item" />
            </div>
          </template>
        </Slideshow>
      </div>
    </div>

    <Lightbox :src="lightboxSrc" @close="lightboxSrc = null" />
  </section>
</template>
