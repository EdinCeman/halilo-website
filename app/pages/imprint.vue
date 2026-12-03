<script setup lang="ts">
import { legal } from '~~/shared/legalContent'
const { lang } = useSiteContent()
useSeoMeta({
  title: () => `${legal[lang.value].imprint.title} · Halilo Catering`,
  description: () => legal[lang.value].imprint.intro,
})
</script>

<template>
  <LegalPage slug="imprint" />
</template>
