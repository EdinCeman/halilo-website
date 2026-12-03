<script setup lang="ts">
import { legal } from '~~/shared/legalContent'
const { lang } = useSiteContent()
useSeoMeta({
  title: () => `${legal[lang.value].privacy.title} · Halilo Catering`,
  description: () => legal[lang.value].privacy.intro,
})
</script>

<template>
  <LegalPage slug="privacy" />
</template>
