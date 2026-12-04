<script setup lang="ts">
import type { Quote } from '~/composables/useSiteContent'

defineProps<{ quote: Quote }>()
</script>

<template>
  <figure
    class="relative m-0 overflow-hidden rounded-lg border border-[rgba(211,170,100,0.28)] px-7 pb-9 pt-14 text-center sm:px-12"
    style="background: linear-gradient(180deg, rgba(211,170,100,0.08), rgba(242,239,233,0.02));"
  >
    <span
      aria-hidden="true"
      class="pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 select-none leading-none text-[rgba(211,170,100,0.3)]"
      style="font-family: var(--font-heading); font-size: 86px;"
    >&ldquo;</span>

    <blockquote class="relative z-10 m-0">
      <p
        class="m-0 text-[19px] italic leading-[1.6] text-[#f4f1ea] sm:text-[22px]"
        style="font-family: var(--font-body);"
      >
        {{ quote.text }}
      </p>
    </blockquote>

    <div class="mx-auto mb-4 mt-6 h-px w-10 bg-[rgba(211,170,100,0.55)]" />

    <figcaption class="text-[12px] uppercase tracking-[0.18em] text-[#d3aa64]">
      {{ quote.who }}
    </figcaption>
  </figure>
</template>
