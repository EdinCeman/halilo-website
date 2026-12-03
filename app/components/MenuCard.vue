<script setup lang="ts">
import type { Menu } from '~/composables/useSiteContent'

interface Props {
  menu: Menu
  courseHeading?: string
  ctaLabel?: string
  ctaHref?: string
}

withDefaults(defineProps<Props>(), {
  ctaHref: '#order',
})
</script>

<template>
  <article
    class="flex flex-col gap-[14px] rounded border border-[var(--color-divider)] bg-white p-[30px] shadow-[var(--shadow-plate-sm)] transition-colors hover:border-[var(--color-gold)]"
  >
    <div v-if="menu.tags?.length" class="flex flex-wrap gap-1.5">
      <span
        v-for="tag in menu.tags"
        :key="tag"
        class="rounded-[3px] bg-[var(--color-gold-100)] px-2.5 py-[3px] text-[11px] tracking-[0.02em] text-[var(--color-gold-800)]"
      >
        {{ tag }}
      </span>
    </div>

    <header class="grid gap-1">
      <h3 class="m-0 text-[24px] leading-[1.15] text-[var(--color-ink)]">{{ menu.title }}</h3>
      <p
        v-if="menu.subtitle"
        class="m-0 font-display text-[12px] uppercase tracking-[0.18em] text-[var(--color-gold-700)]"
      >
        {{ menu.subtitle }}
      </p>
    </header>

    <p class="m-0 text-[15px] text-[var(--color-neutral-800)]">{{ menu.description }}</p>

    <div class="mt-1 grid gap-2">
      <div
        v-if="courseHeading"
        class="font-display text-[11px] uppercase tracking-[0.18em] text-[var(--color-neutral-700)]"
      >
        {{ courseHeading }}
      </div>
      <ul class="m-0 grid list-none gap-1.5 border-t border-[var(--color-divider)] p-0 pt-3">
        <li
          v-for="course in menu.courses"
          :key="course"
          class="flex items-start gap-2.5 text-[15px] leading-[1.55] text-[var(--color-neutral-800)]"
        >
          <span class="mt-2 h-px w-3 flex-none bg-[var(--color-gold-600)]" />
          <span>{{ course }}</span>
        </li>
      </ul>
    </div>

    <footer v-if="ctaLabel" class="mt-auto flex flex-wrap justify-end pt-3">
      <OutlineButton :label="ctaLabel" :href="ctaHref" size="sm" variant="onLight" />
    </footer>
  </article>
</template>
