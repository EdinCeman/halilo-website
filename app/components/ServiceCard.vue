<script setup lang="ts">
import type { Service } from '~/composables/useSiteContent'

interface Props {
  service: Service
  ctaLabel?: string
  ctaHref?: string
}
withDefaults(defineProps<Props>(), {
  ctaHref: '#order',
})
</script>

<template>
  <article
    class="flex flex-col gap-[14px] rounded border border-[var(--color-divider)] bg-transparent p-[30px]"
  >
    <NumberBadge :value="service.no" />
    <h3 class="m-0 text-[24px]">{{ service.title }}</h3>
    <p class="m-0 text-[var(--color-neutral-800)]">{{ service.body }}</p>
    <ul class="m-0 grid list-none gap-2 p-0">
      <li
        v-for="point in service.points"
        :key="point"
        class="flex items-start gap-2.5 text-[15px] text-[var(--color-neutral-800)]"
      >
        <span class="font-bold text-[var(--color-gold-600)]">—</span>
        <span>{{ point }}</span>
      </li>
    </ul>
    <div v-if="ctaLabel" class="mt-auto self-start">
      <OutlineButton :label="ctaLabel" :href="ctaHref" size="sm" variant="onLight" />
    </div>
  </article>
</template>
