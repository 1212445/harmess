export const ASSET_BASE = '/assets/hermes/agent/'

export const HERMES_VIDEO = '/assets/hermes/hermes-desktop.mp4'

export interface Feature {
  meta: string
  title: string
  desc: string
  img: string
  /** Drives the per-plate art modifier, e.g. `landing-feature-art--feature-connect`. */
  slug: string
}

export const FEATURES: Feature[] = [
  {
    meta: '#1 Connect',
    title: 'Lives Everywhere',
    desc: 'Telegram, Discord, Slack, WhatsApp, Signal, Email, CLI — and a growing list of platforms. One agent, one memory, every surface.',
    img: ASSET_BASE + 'feature-connect.webp',
    slug: 'feature-connect',
  },
  {
    meta: '#2 Remember',
    title: 'Persistent Memory',
    desc: 'It learns your projects, auto-generates skills, and never forgets how it solved a problem.',
    img: ASSET_BASE + 'feature-memory.webp',
    slug: 'feature-memory',
  },
  {
    meta: '#3 Schedule',
    title: 'Focused Automation',
    desc: 'Natural-language scheduling for reports, backups, and briefings — running unattended through the gateway, focused every time.',
    img: ASSET_BASE + 'feature-automation.webp',
    slug: 'feature-automation',
  },
  {
    meta: '#4 Delegate',
    title: 'Tasks Multiplied',
    desc: 'Isolated subagents with their own conversations, terminals, and Python RPC scripts for zero-context-cost pipelines.',
    img: ASSET_BASE + 'feature-delegate.webp',
    slug: 'feature-delegate',
  },
  {
    meta: '#5 Search',
    title: 'Browse the Web',
    desc: 'Web search, browser automation, vision, image generation, text-to-speech, and multi-model reasoning.',
    img: ASSET_BASE + 'feature-search.webp',
    slug: 'feature-search',
  },
  {
    meta: '#6 Experiment',
    title: 'Isolated Sandboxing',
    desc: 'Five backends — local, Docker, SSH, Singularity, Modal — with container hardening and namespace isolation.',
    img: ASSET_BASE + 'feature-sandbox.webp',
    slug: 'feature-sandbox',
  },
]

export interface Faq {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: 'How does pricing work?',
    a: 'Hermes Agent is free and open source under the MIT license. Model providers and optional hosted services have their own pricing. You can use your own provider or connect to Nous Portal for model and tool credits; cloud hosting is optional.',
  },
  {
    q: 'How do I get started?',
    a: 'Download Hermes Desktop for macOS or Windows, or use the terminal installation command above. Follow the setup steps to connect a model provider, then start a conversation. For an always-on hosted agent, choose Deploy in the cloud.',
  },
  {
    q: 'How do I chat with my agent?',
    a: 'Use Hermes Desktop or the terminal, or connect a messaging platform such as Telegram, Discord, Slack, WhatsApp, Signal, or email. The documentation walks you through configuring each integration.',
  },
  {
    q: 'Does my agent keep its data between sessions?',
    a: 'Yes. Hermes stores conversations, memories, and skills so you can return to your work in a later session. Keep a backup of your Hermes data directory when moving to another computer.',
  },
  {
    q: 'What happens when I stop my agent?',
    a: 'Stopping a local agent ends its running process, but does not delete its saved conversations, memories, or skills. Start it again to continue. Tasks that need an active agent will not run while it is stopped; hosted agents are managed separately in Nous Portal.',
  },
]

export interface PlanRow {
  label: string
  values: string[]
}

export const PLAN_COLUMNS = ['Free', 'Plus', 'Super', 'Ultra']

export const PLAN_ROWS: PlanRow[] = [
  { label: 'Price', values: ['$0, pay as you go', '$20 / month', '$100 / month', '$200 / month'] },
  {
    label: 'Best for',
    values: [
      'Trying Hermes on free models',
      'Everyday personal use',
      'Frequent research and coding',
      'Heavy individual use',
    ],
  },
  { label: 'Usage', values: ['Free', 'Shared', '5× Plus', '10× Plus'] },
  {
    label: 'Pay-as-you-go top-ups',
    values: ['', 'Included', 'Included', 'Included'],
  },
  {
    label: 'Models',
    values: ['Free models only', 'Free and paid models', 'Free and paid models', 'Free and paid models'],
  },
  {
    label: 'Hosted tools\nWeb search, images, speech, cloud browser',
    values: ['—', 'Included', 'Included', 'Included'],
  },
  {
    label: 'Cloud hosting\nOne agent, up to this size',
    values: ['—', '4 GB RAM, 25 GB disk', '4 GB RAM, 100 GB disk', '8 GB RAM, 100 GB disk'],
  },
  { label: 'Rate limits', values: ['Standard', 'High', 'High', 'High'] },
  { label: 'Start', values: ['Start free', 'Start Plus', 'Start Super', 'Start Ultra'] },
]
