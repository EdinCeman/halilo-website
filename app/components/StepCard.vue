<script setup lang="ts">
import type { Step } from '~/composables/useSiteContent'

defineProps<{ step: Step }>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <NumberBadge :value="step.no" size="lg" />
    <h3 class="m-0 text-[21px]">{{ step.title }}</h3>
    <p class="m-0 text-[var(--color-neutral-800)]">{{ step.body }}</p>
  </div>
</template>
