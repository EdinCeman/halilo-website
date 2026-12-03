<script setup lang="ts">
// Preload the hero's LCP image (the video poster) so it paints as early as possible.
useHead({
  link: [
    {
      rel: 'preload',
      as: 'image',
      href: '/design/hero-poster.webp',
      fetchpriority: 'high',
    },
  ],
})
</script>

<template>
  <div>
    <HeroSection />
    <WelcomeSection />
    <ServicesSection />
    <MenusSection />
    <StepsSection />
    <ReferencesSection />
    <EventsSection />
    <InstagramSection />
    <OrderSection />
  </div>
</template>
