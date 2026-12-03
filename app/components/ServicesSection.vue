<script setup lang="ts">
import type { Service } from '~/composables/useSiteContent'

interface Props {
  kicker?: string
  title?: string
  body?: string
  services?: Service[]
  ctaLabel?: string
  ctaHref?: string
}

const { t } = useSiteContent()

const props = defineProps<Props>()

const kickerText = computed(() => props.kicker ?? t.value.servicesKicker)
const titleText = computed(() => props.title ?? t.value.servicesTitle)
const bodyText = computed(() => props.body ?? t.value.servicesBody)
const items = computed<Service[]>(() => props.services ?? t.value.services)
const cta = computed(() => props.ctaLabel ?? t.value.ctaOrderShort)
</script>

<template>
  <section
    id="services"
    class="border-y border-[var(--color-divider)] bg-[var(--color-canvas-2)]"
    style="padding-block: clamp(64px, 9vw, 112px);"
  >
    <div class="mx-auto" style="max-width: 1120px; padding-inline: clamp(20px, 5vw, 48px);">
      <SectionKicker :label="kickerText" />
      <SectionHeading :text="titleText" size="lg" :max-ch="22" class="mb-4" />
      <p class="mb-11 text-[var(--color-neutral-800)]" style="max-width: 52ch;">
        {{ bodyText }}
      </p>

      <div
        class="grid gap-6"
        style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));"
      >
        <ServiceCard
          v-for="service in items"
          :key="service.no"
          :service="service"
          :cta-label="service.ctaLabel ?? cta"
          :cta-href="service.ctaHref ?? ctaHref ?? '#order'"
        />
      </div>
    </div>
  </section>
</template>
