<script setup lang="ts">
interface Props {
  src: string | null
}
defineProps<Props>()
const emit = defineEmits<{ close: [] }>()

const close = () => emit('close')

onMounted(() => {
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close()
  }
  window.addEventListener('keydown', onKey)
  onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="src"
      class="fixed inset-0 z-[60] grid cursor-zoom-out place-items-center bg-[rgba(8,8,7,0.93)] p-6"
      @click="close"
    >
      <img
        :src="src"
        alt=""
        class="rounded border-[6px] border-[#f2efe9]"
        style="max-width: 92vw; max-height: 86vh;"
      />
    </div>
  </Teleport>
</template>
