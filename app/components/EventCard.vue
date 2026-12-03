<script setup lang="ts">
import type { EventItem } from '~/composables/useSiteContent'

defineProps<{ event: EventItem }>()
</script>

<template>
  <article
    class="flex flex-col gap-2 rounded border border-[var(--color-divider)] p-[26px] transition-colors hover:border-[var(--color-gold)]"
    style="min-height: 168px;"
  >
    <h3 class="m-0 text-[22px] text-[var(--color-ink)]">{{ event.title }}</h3>
    <p class="m-0 text-[15px] text-[var(--color-neutral-800)]">{{ event.body }}</p>
  </article>
</template>
