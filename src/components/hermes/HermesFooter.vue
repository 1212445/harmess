<script setup lang="ts">
const NOUS_BASE = '/assets/hermes/landing/'
</script>

<template>
  <footer class="relative grid overflow-hidden bg-[var(--hermes-paper)] text-[var(--hw-teams-ink)]">
    <p
      aria-hidden="true"
      class="hw-teams-ghost pointer-events-none w-full select-none px-5 pt-9 pb-2 text-center"
    >
      <span class="hw-gothic block text-[clamp(88px,19vw,260px)] font-light leading-[0.78] tracking-[-0.03em]">
        Hermes
      </span>
    </p>

    <div class="hw-container self-end">
      <div
        class="hw-mono relative flex flex-wrap items-center gap-x-20 gap-y-6 self-end py-[60px] max-md:gap-x-6 max-md:py-10"
      >
        <div class="flex min-w-0 flex-1 flex-col gap-[1em] max-md:order-2 max-md:basis-[calc(50%-12px)]">
          <p>The Internet's Own AI</p>
          <p>© 2026, Nous Research, Inc.</p>
        </div>

        <div class="flex items-center gap-5 max-md:order-1 max-md:basis-full max-md:justify-center">
          <span
            role="img"
            aria-label="Nous Portal"
            class="h-[57px] w-10 bg-current"
            :style="{
              maskImage: `url(${NOUS_BASE}nous-portal-badge.svg)`,
              maskPosition: 'center',
              maskRepeat: 'no-repeat',
              maskSize: 'contain',
            }"
          ></span>
          <span
            role="img"
            aria-label="Nous Research"
            class="h-[57px] w-10 bg-current"
            :style="{
              maskImage: `url(${NOUS_BASE}teams/hermes-wing.svg)`,
              maskPosition: 'center',
              maskRepeat: 'no-repeat',
              maskSize: 'contain',
            }"
          ></span>
        </div>

        <div class="flex items-center gap-6 max-md:order-3">
          <a href="#" class="underline underline-offset-2">Terms</a>
          <span aria-hidden="true">|</span>
          <a href="#" class="underline underline-offset-2">Privacy</a>
          <span aria-hidden="true">·</span>
          <a href="#" class="underline underline-offset-2">MIT License · 2026</a>
        </div>
      </div>
    </div>
  </footer>
</template>
