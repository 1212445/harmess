import Lenis from 'lenis'
import { onBeforeUnmount, onMounted } from 'vue'

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

interface ParallaxNode {
  el: HTMLElement
  top: number
  height: number
  last: string
}

/**
 * Drives every scroll-linked effect of the landing page from a single rAF loop.
 *
 * The three channels are written as CSS custom properties so the browser keeps
 * the compositing work out of JavaScript:
 *  - `--py-hero`             hero art vertical lag
 *  - `--py-img`              per-image parallax offset
 *  - `--hw-footer-opacity`   Nous footer fade-in
 *  - `--hw-footer-lift`      Nous footer rise
 */
export function useHermesMotion() {
  let lenis: Lenis | null = null
  let frameId = 0
  let viewportHeight = 0
  let lastHero = ''
  let lastOpacity = ''
  let lastLift = ''

  const parallax: ParallaxNode[] = []
  const heroNodes: HTMLElement[] = []
  let reveal: HTMLElement | null = null
  let revealBase = 0
  let revealSpan = 0

  function measure() {
    viewportHeight = window.innerHeight

    parallax.length = 0
    document.querySelectorAll<HTMLElement>('.hw-parallax').forEach((el) => {
      const host = el.parentElement
      if (!host) return
      const rect = host.getBoundingClientRect()
      parallax.push({
        el,
        top: rect.top + window.scrollY,
        height: rect.height,
        last: '',
      })
    })

    heroNodes.length = 0
    document
      .querySelectorAll<HTMLElement>('.hw-hero-parallax')
      .forEach((el) => heroNodes.push(el))

    reveal = document.querySelector<HTMLElement>('.hw-footer-reveal')
    if (reveal) {
      const marginTop = parseFloat(getComputedStyle(reveal).marginTop) || 0
      revealSpan = Math.max(0, -marginTop)
      revealBase = reveal.getBoundingClientRect().top + window.scrollY + revealSpan
    }
  }

  function update(scroll: number) {
    if (heroNodes.length) {
      const value = `${clamp(scroll * 0.35, 0, viewportHeight).toFixed(1)}px`
      if (value !== lastHero) {
        lastHero = value
        heroNodes.forEach((el) => el.style.setProperty('--py-hero', value))
      }
    }

    for (const node of parallax) {
      const norm = clamp(
        (node.top - scroll + node.height / 2 - viewportHeight / 2) /
          (viewportHeight / 2 + node.height / 2),
        -1,
        1,
      )
      const value = `${(-(norm * node.height * 0.1)).toFixed(1)}px`
      if (value !== node.last) {
        node.last = value
        node.el.style.setProperty('--py-img', value)
      }
    }

    if (!reveal) return

    const remaining = revealBase - scroll
    const opacity = clamp(
      (viewportHeight * 0.72 - remaining) / (viewportHeight * 0.38),
      0,
      1,
    )
    const opacityText = opacity.toFixed(3)
    if (opacityText !== lastOpacity) {
      lastOpacity = opacityText
      reveal.style.setProperty('--hw-footer-opacity', opacityText)
      reveal.style.setProperty('--hw-footer-pe', opacity > 0.98 ? 'auto' : 'none')
    }

    if (revealSpan > 0) {
      const progress = clamp(1 - remaining / revealSpan, 0, 1)
      const lift =
        (revealSpan * (1 - Math.exp(-3.2 * (1 - progress)))) / 3.2
      const liftText = `${lift.toFixed(1)}px`
      if (liftText !== lastLift) {
        lastLift = liftText
        reveal.style.setProperty('--hw-footer-lift', liftText)
      }
    }
  }

  function loop(time: number) {
    lenis?.raf(time)
    update(lenis ? lenis.scroll : window.scrollY)
    frameId = requestAnimationFrame(loop)
  }

  function remeasure() {
    measure()
    update(lenis ? lenis.scroll : window.scrollY)
    lenis?.resize()
  }

  onMounted(() => {
    lenis = new Lenis({
      lerp: 0.09,
      anchors: true,
      autoRaf: false,
      autoResize: false,
    })

    measure()
    update(0)
    frameId = requestAnimationFrame(loop)

    window.addEventListener('resize', remeasure)
    document.fonts?.ready.then(remeasure)
    document
      .querySelectorAll<HTMLImageElement>('img')
      .forEach((img) => {
        if (!img.complete) img.addEventListener('load', remeasure, { once: true })
      })
  })

  onBeforeUnmount(() => {
    cancelAnimationFrame(frameId)
    window.removeEventListener('resize', remeasure)
    lenis?.destroy()
    lenis = null
  })
}
