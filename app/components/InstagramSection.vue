<script setup lang="ts">
interface Slide {
  src: string
  alt?: string
}

interface Props {
  title?: string
  handle?: string
  href?: string
  slides?: Slide[]
}

const { t } = useSiteContent()

const props = defineProps<Props>()

const titleText = computed(() => props.title ?? t.value.igTitle)
const handleText = computed(() => props.handle ?? '@halilo_catering')
const linkHref = computed(() => props.href ?? 'https://www.instagram.com/halilo_catering')

const defaultSlides: Slide[] = [
  { src: '/design/poolside-corner.webp', alt: 'Poolside food corner' },
  { src: '/design/dessert-table.webp', alt: 'Dessert table' },
  { src: '/design/buffet-setup.webp', alt: 'Buffet setup' },
  { src: '/design/plated-service.webp', alt: 'Plated service' },
  { src: '/design/grill-station.webp', alt: 'Grill station' },
]

const items = computed<Slide[]>(() => props.slides ?? defaultSlides)
</script>

<template>
  <section
    class="border-t border-[var(--color-divider)] bg-[var(--color-canvas)]"
    style="padding-block: clamp(48px, 7vw, 88px);"
  >
    <div
      class="mx-auto flex flex-wrap items-center justify-between gap-5"
      style="max-width: 1180px; padding-inline: clamp(20px, 5vw, 48px);"
    >
      <SectionHeading :text="titleText" :level="3" size="sm" />
      <GoldButton :label="handleText" :href="linkHref" size="md" />
    </div>

    <div class="mx-auto" style="max-width: 720px; padding: 28px clamp(20px, 5vw, 48px) 0;">
      <Slideshow :items="items" :key-by="(s) => s.src">
        <template #default="{ item }">
          <div style="aspect-ratio: 1 / 1;">
            <img
              :src="item.src"
              :alt="item.alt || ''"
              loading="lazy"
              decoding="async"
              width="1400"
              height="1400"
              class="plate block h-full w-full object-cover"
            />
          </div>
        </template>
      </Slideshow>
    </div>
  </section>
</template>
