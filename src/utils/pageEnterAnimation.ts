const STAGGER_MS = 45
const MAX_STAGGER_MS = 420
const MAX_ANIMATED_ELEMENTS = 28
const CLEANUP_BUFFER_MS = 650

const EXCLUDED_SELECTOR = 'script, style, .secret-spacer, .preview-overlay, [data-no-enter]'
const UNWRAP_SELECTOR = [
  'section',
  '.gn-section-box',
  '.category',
  '.tab-content-wrap',
  '.thumbnails',
  '.libraries-grid',
  '.showcase-grid',
  '.tools-grid',
  '.shops-socials-grid',
  '.link-column',
  '.buttons-stack',
  '.hero-text-container',
  '.not-found-card',
].join(', ')

function expandChildren(parent: Element, out: HTMLElement[], depth = 0): void {
  const children = Array.from(parent.children).filter(
    (el): el is HTMLElement => el instanceof HTMLElement && !el.matches(EXCLUDED_SELECTOR),
  )

  for (const child of children) {
    if (out.length >= MAX_ANIMATED_ELEMENTS) return

    if (depth < 4 && child.matches(UNWRAP_SELECTOR) && child.children.length > 0) {
      expandChildren(child, out, depth + 1)
    } else if (!child.matches('section, .gn-section-box, .category')) {
      out.push(child)
    }
  }
}

function collectTargets(rootEl: Element): HTMLElement[] {
  const explicit = Array.from(rootEl.querySelectorAll<HTMLElement>('[data-enter]'))
  if (explicit.length > 0) {
    return explicit.slice(0, MAX_ANIMATED_ELEMENTS)
  }

  const container = rootEl.classList.contains('content-panel')
    ? rootEl
    : (rootEl.querySelector('.content-panel') ?? rootEl)

  const targets: HTMLElement[] = []
  expandChildren(container, targets)
  if (targets.length === 1 && targets[0].children.length > 1) {
    const inner: HTMLElement[] = []
    expandChildren(targets[0], inner)
    if (inner.length > 0) {
      return inner
    }
  }

  return targets
}

export function triggerPageEnter(rootEl: Element): void {
  if (typeof window === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const targets = collectTargets(rootEl)

  targets.forEach((el, index) => {
    el.classList.remove('gn-enter-left', 'gn-enter-right')

    const directionClass = Math.random() < 0.5 ? 'gn-enter-left' : 'gn-enter-right'
    const delay = Math.min(index * STAGGER_MS, MAX_STAGGER_MS)

    el.style.setProperty('--gn-enter-delay', `${delay}ms`)
    el.classList.add(directionClass)

    window.setTimeout(() => {
      el.classList.remove(directionClass)
      el.style.removeProperty('--gn-enter-delay')
    }, delay + CLEANUP_BUFFER_MS)
  })
}
