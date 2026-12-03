<script setup lang="ts">
const columns = [
  {
    title: 'Research',
    links: [
      { text: 'Nous', href: 'https://nousresearch.com' },
      { text: 'Research', href: '#' },
      { text: 'Releases', href: '#' },
      { text: 'Careers', href: '#' },
      { text: 'Blog', href: '#' },
      { text: 'Shop', href: '#' },
      { text: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Products',
    links: [
      { text: 'Hermes', href: '#' },
      { text: 'Agent', href: '#' },
      { text: 'Business', href: '#' },
      { text: 'Enterprise', href: '#' },
      { text: 'Compare', href: '#' },
      { text: 'Via terminal', href: '#' },
      { text: 'For Mac OS', href: '#' },
      { text: 'For Windows', href: '#' },
      { text: 'For Linux', href: '#' },
      { text: 'In the cloud', href: '#' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { text: 'Community', href: '#' },
      { text: 'Go to Discord', href: '#' },
      { text: 'Go to GitHub', href: '#' },
      { text: 'Go to X.com', href: '#' },
      { text: 'Go to YouTube', href: '#' },
      { text: 'Go to Facebook', href: '#' },
      { text: 'Go to Instagram', href: '#' },
      { text: 'Go to TikTok', href: '#' },
      { text: 'Go to LinkedIn', href: '#' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { text: 'Portal', href: 'https://portal.nousresearch.com/' },
      { text: 'Create account', href: 'https://portal.nousresearch.com/' },
      { text: 'Sign in', href: 'https://portal.nousresearch.com/' },
      { text: 'Plans', href: '#' },
    ],
  },
]

const socials = [
  {
    label: 'Discord',
    path: 'M20 12a8 8 0 1 0-8.4 8A8.6 8.6 0 0 0 20 12Zm-12 0a4 4 0 0 1 8 0v4.5a4 4 0 0 1-8 0V12Zm10-4.2-1.9 1a4.3 4.3 0 0 0-2.2 0l-1.9-1-1.6.7 2 1.1a5.6 5.6 0 0 0-1.7 0l-1.3-.6-.9.5 1.6 1a6.6 6.6 0 0 0-2 1.4l-.7-.9-.8.1.3 1.4a7.9 7.9 0 0 0-1.3 3.4H5.9a6.6 6.6 0 0 1 1.3-3.4l.3-1.4-.8-.1-.7.9a6.6 6.6 0 0 0-2-1.4l1.6-1-.9-.5-1.3.6a5.6 5.6 0 0 0-1.7 0l2-1.1-1.6-.7ZM9.5 14a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Zm5 0a.9.9 0 1 0 0-1.8.9.9 0 0 0 0 1.8Z',
  },
  {
    label: 'X',
    path: 'M17.5 3h3.1l-6.8 7.8L21.8 21h-6.2l-4.9-6.4L5 21H1.9l7.3-8.3L1.5 3h6.4l4.4 5.8L17.5 3Zm-1.1 16h1.7L7.7 4.9H5.9L16.4 19Z',
  },
  {
    label: 'GitHub',
    path: 'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7 1 .7 2V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z',
  },
  {
    label: 'Facebook',
    path: 'M14 9V7.2c0-.8.2-1.2 1.3-1.2H16V3.1C15.7 3 15.1 3 14.4 3 12.8 3 11.8 4 11.8 6v3H9v3.6h2.8V21H15v-8.4h2.8L18 9h-4Z',
  },
  {
    label: 'Instagram',
    path: 'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .3-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.3 2.2-.4C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1 0-1.7.2-2.1.3-.5.2-.9.5-1.3.9-.4.4-.7.8-.9 1.3-.1.4-.3 1-.3 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c0 1.1.2 1.7.3 2.1.2.5.5.9.9 1.3.4.4.8.7 1.3.9.4.1 1 .3 2.1.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1 0 1.7-.2 2.1-.3.5-.2.9-.5 1.3-.9.4-.4.7-.8.9-1.3.1-.4.3-1 .3-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c0-1.1-.2-1.7-.3-2.1a3.5 3.5 0 0 0-.9-1.3 3.5 3.5 0 0 0-1.3-.9c-.4-.1-1-.3-2.1-.3C15.5 4 15.1 4 12 4Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.1-3.2a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z',
  },
  {
    label: 'TikTok',
    path: 'M16.6 2h-3v13.1a2.6 2.6 0 1 1-2.2-2.6V9.3a5.7 5.7 0 1 0 5.2 5.7V8.8a6.4 6.4 0 0 0 3.6 1.1V6.8a3.6 3.6 0 0 1-3.6-3.6V2Z',
  },
  {
    label: 'LinkedIn',
    path: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v11H3v-11Zm7 0h3.8v1.5h.05a4.2 4.2 0 0 1 3.75-2c4 0 4.4 2.4 4.4 5.5v6h-4v-5.3c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.4h-4v-11Z',
  },
]
</script>

<template>
  <div class="hw-footer-reveal md:-mt-[100dvh]">
    <footer class="hw-footer-soften bg-[var(--hermes-primary)] text-[var(--hw-fg)]">
      <div class="hw-container py-16 md:py-20">
        <div class="flex flex-col gap-3">
          <p class="hw-gothic text-[32px] font-light leading-none normal-case">Nous Research</p>
          <p class="hw-mono text-[11px] uppercase tracking-[0.1em] opacity-70">
            The Internet's Own AI.
          </p>
        </div>

        <div class="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          <div v-for="column in columns" :key="column.title" class="flex flex-col gap-2.5">
            <p class="hw-mono text-[11px] font-medium uppercase tracking-[0.1em] opacity-60">
              {{ column.title }}
            </p>
            <a
              v-for="link in column.links"
              :key="link.text"
              :href="link.href"
              class="hw-mono text-[13px] uppercase tracking-[0.1em] opacity-90 transition-opacity hover:opacity-100"
              >{{ link.text }}</a
            >
          </div>
        </div>

        <div class="mt-14 flex flex-wrap items-center gap-5">
          <a
            v-for="social in socials"
            :key="social.label"
            href="#"
            :aria-label="social.label"
            class="grid size-8 place-items-center opacity-80 transition-opacity hover:opacity-100"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-[18px]">
              <path :d="social.path" />
            </svg>
          </a>
        </div>

        <div
          class="hw-mono mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/20 pt-8 text-[11px] uppercase tracking-[0.1em] opacity-70"
        >
          <span>© 2026, Nous Research, Inc.</span>
          <a href="#" class="underline underline-offset-2">Open Source</a>
          <a href="#" class="underline underline-offset-2">MIT License</a>
          <a href="#" class="underline underline-offset-2">Terms</a>
          <span aria-hidden="true">|</span>
          <a href="#" class="underline underline-offset-2">Privacy</a>
        </div>
      </div>
    </footer>

    <!-- Runway that lets the sticky footer travel up into view. -->
    <div class="h-dvh max-md:hidden" aria-hidden="true"></div>
  </div>
</template>
