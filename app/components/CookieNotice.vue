<script setup lang="ts">
const { lang } = useSiteContent()

const STORAGE_KEY = 'halilo-cookie-notice'
const visible = ref(false)

onMounted(() => {
  try {
    if (!localStorage.getItem(STORAGE_KEY)) visible.value = true
  } catch {
    // storage unavailable (private mode) — show once per session is fine
    visible.value = true
  }
})

function accept() {
  try {
    localStorage.setItem(STORAGE_KEY, '1')
  } catch {
    /* ignore */
  }
  visible.value = false
}

const text = computed(() =>
  lang.value === 'si'
    ? {
        msg: 'Uporabljamo le nujne piškotke za delovanje strani in shranjevanje vaših nastavitev — brez sledenja.',
        more: 'Politika piškotkov',
        ok: 'V redu',
        aria: 'Obvestilo o piškotkih',
      }
    : {
        msg: 'We use only essential cookies to run the site and remember your preferences — no tracking.',
        more: 'Cookie policy',
        ok: 'Got it',
        aria: 'Cookie notice',
      },
)
</script>

<template>
  <div
    v-if="visible"
    role="region"
    :aria-label="text.aria"
    class="fixed inset-x-0 z-50 flex justify-center px-4"
    style="bottom: calc(16px + env(safe-area-inset-bottom, 0px));"
  >
    <div
      class="flex w-full max-w-[640px] flex-col gap-3 rounded-lg border border-[rgba(211,170,100,0.4)] bg-[rgba(13,13,12,0.97)] p-4 text-[#e8e4dc] shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-4"
    >
      <p class="m-0 flex-1 text-[14px] leading-relaxed">
        {{ text.msg }}
        <NuxtLink to="/cookies" class="whitespace-nowrap font-semibold text-[#d3aa64] underline underline-offset-2">
          {{ text.more }}
        </NuxtLink>
      </p>
      <button
        type="button"
        class="min-h-[44px] shrink-0 cursor-pointer rounded border border-[rgba(211,170,100,0.6)] bg-[#d3aa64] px-5 py-2 text-[14px] font-semibold text-[#1a1407] transition-colors hover:bg-[#e0bd7f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d3aa64]"
        @click="accept"
      >
        {{ text.ok }}
      </button>
    </div>
  </div>
</template>
