<script setup lang="ts">
import type { Quote } from '~/composables/useSiteContent'

defineProps<{ quote: Quote }>()
</script>

<template>
  <blockquote
    class="m-0 rounded border border-[rgba(211,170,100,0.3)] bg-[rgba(242,239,233,0.05)] p-6"
  >
    <p class="mb-3.5 text-[17px] text-[#f2efe9]">{{ quote.text }}</p>
    <footer class="text-[14px] text-[#d3aa64]">{{ quote.who }}</footer>
  </blockquote>
</template>
