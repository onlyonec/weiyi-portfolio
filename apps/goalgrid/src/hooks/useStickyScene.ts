import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"

gsap.registerPlugin(ScrollTrigger)

const MOBILE_BREAKPOINT = 768

interface StickySceneOptions {
  /** Selector for text blocks that drive state changes */
  blocks?: string
  /** Selector for the visual panel (pinned side) */
  visual?: string
  /** Number of states/scenes within this sticky */
  stateCount?: number
}

function showFirstState(visualEl: HTMLElement | null): void {
  if (visualEl) {
    visualEl.dataset.state = "0"
    visualEl.dataset.progress = "0"
  }
}

function createBlockTriggers(blockEls: NodeListOf<HTMLElement>, visualEl: HTMLElement, count: number): ScrollTrigger[] {
  const triggers: ScrollTrigger[] = []

  blockEls.forEach((block, i) => {
    const progressStart = i / count
    const trigger = ScrollTrigger.create({
      trigger: block,
      start: "top center",
      end: "bottom center",
      onEnter: () => {
        visualEl.dataset.state = String(i)
        visualEl.dataset.progress = String(progressStart)
      },
      onEnterBack: () => {
        visualEl.dataset.state = String(i)
        visualEl.dataset.progress = String(progressStart)
      },
    })
    triggers.push(trigger)
  })

  return triggers
}

export function useStickyScene<T extends HTMLElement>(options: StickySceneOptions = {}) {
  const ref = useRef<T>(null)
  const { blocks = ".sticky-scene__block", visual = ".sticky-scene__visual", stateCount } = options

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      const visualEl = el.querySelector<HTMLElement>(visual)
      showFirstState(visualEl)
      return
    }

    const mm = gsap.matchMedia()

    mm.add(`(min-width: ${MOBILE_BREAKPOINT}px)`, () => {
      const visualEl = el.querySelector<HTMLElement>(visual)
      const blockEls = el.querySelectorAll<HTMLElement>(blocks)
      if (!visualEl || blockEls.length === 0) return

      const count = stateCount ?? blockEls.length

      const pinTrigger = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${el.scrollHeight - window.innerHeight}`,
        pin: visualEl,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      })

      const blockTriggers = createBlockTriggers(blockEls, visualEl, count)

      return () => {
        pinTrigger.kill()
        blockTriggers.forEach((t) => {
          t.kill()
        })
      }
    })

    mm.add(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, () => {
      const visualEl = el.querySelector<HTMLElement>(visual)
      showFirstState(visualEl)
    })

    return () => {
      mm.revert()
    }
  }, [blocks, visual, stateCount])

  return ref
}
