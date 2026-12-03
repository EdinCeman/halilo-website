<script setup lang="ts">
import { legal } from '~~/shared/legalContent'
const { lang } = useSiteContent()
useSeoMeta({
  title: () => `${legal[lang.value].cookies.title} · Halilo Catering`,
  description: () => legal[lang.value].cookies.intro,
})
</script>

<template>
  <LegalPage slug="cookies" />
</template>
