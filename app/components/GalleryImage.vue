<script setup lang="ts">
interface Props {
  src: string
  alt?: string
  aspectRatio?: string
}
withDefaults(defineProps<Props>(), { alt: '', aspectRatio: '4 / 3' })

const emit = defineEmits<{ open: [src: string] }>()
</script>

<template>
  <button
    type="button"
    class="cursor-zoom-in overflow-hidden rounded border-0 bg-none p-0 transition-opacity hover:opacity-90"
    :style="{ aspectRatio }"
    @click="emit('open', src)"
  >
    <img :src="src" :alt="alt" loading="lazy" decoding="async" class="block h-full w-full object-cover" />
  </button>
</template>
