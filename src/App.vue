<script setup lang="ts">
import HermesNav from './components/hermes/HermesNav.vue'
import HermesHero from './components/hermes/HermesHero.vue'
import HermesDesktop from './components/hermes/HermesDesktop.vue'
import HermesFeatures from './components/hermes/HermesFeatures.vue'
import HermesFaq from './components/hermes/HermesFaq.vue'
import HermesPortal from './components/hermes/HermesPortal.vue'
import HermesFooter from './components/hermes/HermesFooter.vue'
import NousFooter from './components/hermes/NousFooter.vue'
import { useHermesMotion } from './composables/useHermesMotion'

useHermesMotion()
</script>

<template>
  <div class="min-h-screen w-full uppercase">
    <HermesNav />
    <main>
      <HermesHero />
      <HermesDesktop />
      <HermesFeatures />
      <HermesFaq />
      <HermesPortal />
    </main>
    <HermesFooter />
    <NousFooter />
  </div>
</template>
