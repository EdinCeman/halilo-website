<script setup lang="ts">
import { legal } from '~~/shared/legalContent'
const { lang } = useSiteContent()
useSeoMeta({
  title: () => `${legal[lang.value].terms.title} · Halilo Catering`,
  description: () => legal[lang.value].terms.intro,
})
</script>

<template>
  <LegalPage slug="terms" />
</template>
