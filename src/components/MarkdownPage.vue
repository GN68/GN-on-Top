<script setup lang="ts">
import { ref, onMounted, watch, nextTick } from 'vue'
import { VueMarkdown } from '@crazydos/vue-markdown'
import type { PluggableList } from 'unified'
import remarkGfm from 'remark-gfm'
import rehypeSlug from 'rehype-slug'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/github-dark.css'

const props = withDefaults(
  defineProps<{
    content: string
    variant?: 'default' | 'docs'
  }>(),
  {
    variant: 'default',
  }
)

const containerRef = ref<HTMLElement | null>(null)

const ALERT_PATTERN = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\r?\n?/i

interface HastNode {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: HastNode[]
}

function rehypeGithubAlerts() {
  function visit(node: HastNode) {
    if (node.type === 'element' && node.tagName === 'blockquote' && Array.isArray(node.children)) {
      const firstP = node.children.find((c) => c.type === 'element' && c.tagName === 'p')
      if (firstP && Array.isArray(firstP.children) && firstP.children.length > 0) {
        // Collect leading text to match [!TYPE] even if split across text nodes
        let leading = ''
        for (const child of firstP.children) {
          if (child.type === 'text' && typeof child.value === 'string') {
            leading += child.value
          } else {
            break
          }
        }

        const match = leading.match(ALERT_PATTERN)
        if (match) {
          const kind = match[1].toUpperCase()
          let toStrip = match[0].length

          while (toStrip > 0 && firstP.children.length > 0) {
            const head = firstP.children[0]
            if (head.type !== 'text' || typeof head.value !== 'string') break
            if (head.value.length <= toStrip) {
              toStrip -= head.value.length
              firstP.children.shift()
            } else {
              head.value = head.value.slice(toStrip)
              toStrip = 0
            }
          }

          // Drop leading <br> or blank text right after [!TYPE]
          while (firstP.children.length > 0) {
            const head = firstP.children[0]
            if (head.type === 'element' && head.tagName === 'br') {
              firstP.children.shift()
            } else if (head.type === 'text' && !(head.value ?? '').trim()) {
              firstP.children.shift()
            } else {
              break
            }
          }

          if (firstP.children.length === 0) {
            const pIdx = node.children.indexOf(firstP)
            if (pIdx !== -1) node.children.splice(pIdx, 1)
          }

          node.properties = node.properties || {}
          const existing = Array.isArray(node.properties.className)
            ? (node.properties.className as string[])
            : typeof node.properties.className === 'string'
              ? [node.properties.className]
              : []
          node.properties.className = [...existing, 'md-alert', `md-alert-${kind.toLowerCase()}`]

          node.children.unshift({
            type: 'element',
            tagName: 'div',
            properties: { className: ['md-alert-title'] },
            children: [{ type: 'text', value: kind }],
          })
        }
      }
    }

    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        visit(child)
      }
    }
  }

  return (tree: HastNode) => {
    visit(tree)
  }
}

const remarkPlugins: PluggableList = [remarkGfm]
const rehypePlugins: PluggableList = [rehypeSlug, rehypeGithubAlerts, rehypeHighlight]

function flashHeading(el: HTMLElement) {
  el.classList.remove('is-hash-target')
  // Force reflow so re-clicking the same heading replays the highlight pulse
  void el.offsetWidth
  el.classList.add('is-hash-target')
  setTimeout(() => {
    el.classList.remove('is-hash-target')
  }, 1600)
}

function scrollToId(id: string, behavior: ScrollBehavior = 'smooth'): boolean {
  const root = containerRef.value
  if (!root || !id) return false

  const heading = root.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
  if (!heading) return false

  heading.scrollIntoView({ behavior, block: 'start' })
  flashHeading(heading)
  return true
}

function scrollToCurrentHash(behavior: ScrollBehavior = 'smooth') {
  const rawHash = window.location.hash
  if (!rawHash || rawHash.length <= 1) return
  try {
    const id = decodeURIComponent(rawHash.slice(1))
    scrollToId(id, behavior)
  } catch {
    scrollToId(rawHash.slice(1), behavior)
  }
}

function updateUrlHash(id: string): string {
  const url = new URL(window.location.href)
  url.hash = encodeURIComponent(id)
  window.history.replaceState(window.history.state, '', url.toString())
  return url.toString()
}

function enhanceHeadings() {
  const root = containerRef.value
  if (!root) return

  root.querySelectorAll('.md-heading-anchor').forEach((el) => el.remove())

  root.querySelectorAll<HTMLElement>('h1[id], h2[id], h3[id], h4[id]').forEach((heading) => {
    const id = heading.id
    if (!id) return

    heading.classList.add('md-linkable-heading')

    const anchor = document.createElement('a')
    anchor.className = 'md-heading-anchor'
    anchor.href = `#${encodeURIComponent(id)}`
    anchor.textContent = '#'
    anchor.title = 'Copy direct link to this section'
    anchor.setAttribute('aria-label', `Link to ${heading.textContent?.trim() || id}`)

    const triggerAnchor = async (e: Event) => {
      e.preventDefault()
      e.stopPropagation()

      const shareUrl = updateUrlHash(id)
      scrollToId(id, 'smooth')

      try {
        await navigator.clipboard.writeText(shareUrl)
        anchor.textContent = 'COPIED'
        anchor.classList.add('is-copied')
        setTimeout(() => {
          anchor.textContent = '#'
          anchor.classList.remove('is-copied')
        }, 1500)
      } catch {
        // URL hash is still updated even if clipboard is unavailable
      }
    }

    anchor.addEventListener('click', triggerAnchor)

    // Clicking anywhere on the heading itself (outside an existing link) also saves & copies the anchor
    heading.onclick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('a') && !target.closest('.md-heading-anchor')) return
      void triggerAnchor(e)
    }

    heading.appendChild(anchor)
  })
}

function enhanceCodeBlocks() {
  const root = containerRef.value
  if (!root) return

  root.querySelectorAll('.md-copy-btn').forEach((btn) => btn.remove())

  root.querySelectorAll('pre').forEach((pre) => {
    const codeEl = pre.querySelector('code')
    if (!codeEl) return

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'md-copy-btn'
    btn.textContent = 'COPY'
    btn.setAttribute('aria-label', 'Copy code to clipboard')

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(codeEl.textContent ?? '')
        btn.textContent = 'COPIED'
        btn.classList.add('is-copied')
        setTimeout(() => {
          btn.textContent = 'COPY'
          btn.classList.remove('is-copied')
        }, 1800)
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    })

    pre.appendChild(btn)
  })
}

function handleContainerClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  const link = target?.closest('a')
  if (!link || link.classList.contains('md-heading-anchor')) return

  const href = link.getAttribute('href')
  if (!href || !href.startsWith('#') || href.length <= 1) return

  const id = decodeURIComponent(href.slice(1))
  if (scrollToId(id, 'smooth')) {
    event.preventDefault()
    updateUrlHash(id)
  }
}

async function enhanceAndSyncHash() {
  await nextTick()
  enhanceHeadings()
  enhanceCodeBlocks()
  // Delay slightly so modal transitions/layout settle before scrolling to hash
  requestAnimationFrame(() => {
    scrollToCurrentHash('smooth')
  })
}

onMounted(() => {
  void enhanceAndSyncHash()
})

watch(
  () => props.content,
  () => {
    void enhanceAndSyncHash()
  }
)
</script>

<template>
  <div
    ref="containerRef"
    class="markdown-container"
    :class="{ 'is-docs': props.variant === 'docs' }"
    @click="handleContainerClick"
  >
    <VueMarkdown
      :markdown="props.content"
      :remark-plugins="remarkPlugins"
      :rehype-plugins="rehypePlugins"
    />
  </div>
</template>

<style scoped>
.markdown-container {
  --md-accent: var(--text-accent);
  --md-accent-strong: color-mix(in srgb, var(--text-accent) 60%, transparent);
  --md-accent-mid: color-mix(in srgb, var(--text-accent) 42%, transparent);
  --md-accent-soft: color-mix(in srgb, var(--text-accent) 28%, transparent);
  --md-accent-tint: color-mix(in srgb, var(--text-accent) 12%, transparent);
  --md-accent-subtle: color-mix(in srgb, var(--text-accent) 6%, transparent);

  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.92rem;
  line-height: 1.65;
  min-width: 0;
  overflow-wrap: break-word;
}

.markdown-container :deep(> *:first-child) {
  margin-top: 0;
}

.markdown-container :deep(> *:last-child) {
  margin-bottom: 0;
}

.markdown-container :deep(p) {
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0.55rem 0;
}

.markdown-container :deep(strong) {
  font-weight: 700;
  color: var(--text-bright, #e8eef8);
}

.markdown-container :deep(em) {
  color: var(--text-primary);
  font-style: italic;
}

/* Preserve natural casing so camelCase identifiers in docs stay readable */
.markdown-container :deep(h1),
.markdown-container :deep(h2),
.markdown-container :deep(h3),
.markdown-container :deep(h4),
.markdown-container :deep(h5),
.markdown-container :deep(h6) {
  position: relative;
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--text-bright, #eef3fb);
  text-transform: none;
  letter-spacing: -0.015em;
  line-height: 1.35;
  scroll-margin-top: 1.25rem;
  overflow-wrap: anywhere;
}

.markdown-container :deep(.md-linkable-heading) {
  cursor: pointer;
}

.markdown-container :deep(.md-heading-anchor) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: 0.55rem;
  padding: 0.04rem 0.36rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  line-height: 1.35;
  text-transform: uppercase;
  text-decoration: none !important;
  vertical-align: middle;
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  border-radius: 0;
  opacity: 0;
  transform: translateX(-3px);
  transition: opacity 0.14s ease, transform 0.14s ease, background-color 0.12s ease, color 0.12s ease, border-color 0.12s ease;
}

.markdown-container :deep(.md-linkable-heading:hover .md-heading-anchor),
.markdown-container :deep(.md-heading-anchor:focus-visible),
.markdown-container :deep(.md-heading-anchor.is-copied) {
  opacity: 1;
  transform: translateX(0);
}

.markdown-container :deep(.md-linkable-heading:hover .md-heading-anchor:hover),
.markdown-container :deep(.md-heading-anchor.is-copied) {
  animation: buttonPress 0.2s;
  border-color: var(--md-accent);
  color: var(--md-accent);
  background: var(--md-accent-tint);
  opacity: 1;
}

@keyframes zzzHashFlash {
  0% {
    box-shadow: 0 0 0 2px var(--md-accent), 0 0 22px var(--md-accent-mid);
  }
  100% {
    box-shadow: 0 0 0 0 transparent, 0 0 0 transparent;
  }
}

.markdown-container :deep(.is-hash-target) {
  animation: zzzHashFlash 1.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.markdown-container :deep(h1) {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.25rem 0;
  font-size: 1.38rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  margin: 2rem 0 0.85rem;
  padding: 0 0 0.5rem 0;
  border-bottom: 1px solid var(--border-subtle);
  background-image: linear-gradient(90deg, var(--md-accent-mid) 0 3.5rem, transparent 3.5rem 100%);
  background-position: left bottom;
  background-size: 100% 2px;
  background-repeat: no-repeat;
}

.markdown-container :deep(h1::before) {
  content: '';
  display: inline-block;
  width: 0.42rem;
  height: 1.05em;
  margin-right: 0.65rem;
  background: var(--md-accent-strong);
  transform: skewX(-16deg);
  flex-shrink: 0;
}

.markdown-container :deep(h2) {
  font-size: 1.12rem;
  font-weight: 800;
  margin: 1.65rem 0 0.6rem;
  padding-left: 0.7rem;
  border-left: 3px solid var(--md-accent-mid);
}

.markdown-container :deep(h2:has(> code)) {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.55rem;
  font-size: 0.96rem;
  font-weight: 700;
  line-height: 1.45;
  margin: 1.85rem 0 0.75rem;
  padding: 0.62rem 1rem 0.62rem 0.9rem;
  color: #f3f7fc;
  background-color: #0e131b;
  background-image: var(--pattern-hatch-accent);
  border: 1px solid rgba(146, 161, 185, 0.2);
  border-left: 3px solid var(--md-accent-strong);
  border-radius: 0;
  transition: border-color 0.14s ease, background-color 0.14s ease;
}

.markdown-container :deep(h2:has(> code):hover) {
  border-color: var(--md-accent-soft);
  border-left-color: var(--md-accent);
  background-color: #121822;
}

.markdown-container :deep(h2:has(> code) .md-heading-anchor) {
  margin-left: auto;
}

.markdown-container :deep(h3) {
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: var(--text-secondary);
  margin: 1.1rem 0 0.45rem;
}

.markdown-container :deep(h3::before) {
  content: '▸';
  color: var(--text-muted);
  margin-right: 0.42rem;
  font-size: 0.85em;
}

.markdown-container :deep(h4) {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text-secondary);
  margin: 0.85rem 0 0.3rem;
}

.markdown-container :deep(a) {
  color: var(--md-accent);
  text-decoration: none;
  transition: opacity 0.12s ease, text-decoration-color 0.12s ease;
}

.markdown-container :deep(a:hover) {
  opacity: 0.9;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: var(--md-accent-strong);
}

.markdown-container :deep(ul),
.markdown-container :deep(ol) {
  padding-left: 1.35rem;
  margin: 0.45rem 0 0.9rem;
}

.markdown-container :deep(ul > li::marker) {
  color: var(--text-muted);
}

.markdown-container :deep(ol > li::marker) {
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-weight: 700;
}

.markdown-container :deep(li) {
  color: var(--text-primary);
  line-height: 1.6;
  margin: 0.3rem 0;
}

.markdown-container :deep(li > p) {
  margin: 0.14rem 0;
  color: var(--text-primary);
}

.markdown-container :deep(:not(pre) > code) {
  font-family: var(--font-mono);
  font-size: 0.85em;
  font-weight: 500;
  padding: 0.08em 0.38em;
  border-radius: 0;
  background-color: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #e6edf7;
  overflow-wrap: anywhere;
}

.markdown-container :deep(h1 code),
.markdown-container :deep(h2 code),
.markdown-container :deep(h5 code),
.markdown-container :deep(h6 code) {
  background: transparent;
  border: none;
  padding: 0;
  border-radius: 0;
  font-family: var(--font-mono);
  font-size: inherit;
  font-weight: inherit;
  text-transform: none;
  letter-spacing: -0.015em;
  color: inherit;
}

.markdown-container :deep(h3 code),
.markdown-container :deep(h4 code) {
  display: inline-block;
  margin: 0.15rem 0 0.15rem 0.35rem;
  padding: 0.12em 0.52em;
  background: var(--md-accent-tint);
  color: var(--md-accent);
  border: 1px solid var(--md-accent-soft);
  border-radius: 0;
  font-family: var(--font-mono);
  font-size: 0.96em;
  font-weight: 700;
  text-transform: none;
  letter-spacing: -0.01em;
  vertical-align: baseline;
}

.markdown-container :deep(a > code) {
  color: inherit;
  background-color: var(--md-accent-tint);
  border-color: var(--md-accent-soft);
}

/* Distinguish `Type` `paramName` pairs in generated API docs without boxing the name */
.markdown-container :deep(li code:has(+ code)) {
  display: inline-block;
  color: #c7cfdd;
  background-color: #121720;
  border: 1px solid rgba(199, 207, 221, 0.16);
  border-left: 2px solid var(--md-accent-mid);
  border-radius: 0;
  padding: 0.06em 0.45em;
  font-size: 0.82em;
  font-weight: 600;
  margin-right: 0.45rem;
}

.markdown-container :deep(li code + code) {
  background: transparent;
  border: none;
  padding: 0;
  border-radius: 0;
  color: #f3f7fc;
  font-weight: 700;
  font-size: 0.9em;
}

.markdown-container :deep(pre) {
  position: relative;
  display: block;
  background: #07090e;
  border: 1px solid var(--border-subtle);
  border-top: 2px solid var(--md-accent-soft);
  border-radius: 0;
  padding: 0.95rem 1.1rem;
  margin: 0.95rem 0;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--text-primary);
}

.markdown-container :deep(pre code) {
  display: block;
  background: transparent !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 !important;
  font-family: var(--font-mono);
  font-size: inherit;
  line-height: inherit;
  color: inherit;
  white-space: pre;
}

.markdown-container :deep(pre code.hljs) {
  background: transparent !important;
  padding: 0 !important;
}

.markdown-container :deep(.md-copy-btn) {
  position: absolute;
  top: 0.45rem;
  right: 0.45rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.22rem 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--text-primary);
  background: #0e131b;
  border: 1px solid var(--border-subtle);
  border-radius: 0;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.14s ease, color 0.12s ease, border-color 0.12s ease, background-color 0.12s ease;
}

.markdown-container :deep(pre:hover .md-copy-btn),
.markdown-container :deep(.md-copy-btn:focus-visible),
.markdown-container :deep(.md-copy-btn.is-copied) {
  opacity: 1;
}

.markdown-container :deep(.md-copy-btn:hover),
.markdown-container :deep(.md-copy-btn.is-copied) {
  animation: buttonPress 0.2s;
  border-color: var(--md-accent);
  color: var(--md-accent);
  background: var(--md-accent-tint);
}

.markdown-container :deep(blockquote) {
  margin: 0.9rem 0;
  padding: 0.6rem 1rem;
  border: 1px solid var(--md-accent-tint);
  border-left: 3px solid var(--md-accent-mid);
  background-color: rgba(12, 16, 22, 0.8);
  background-image: var(--pattern-hatch-accent);
  border-radius: 0;
  color: var(--text-secondary);
}

.markdown-container :deep(blockquote p) {
  margin: 0.25rem 0;
}

.markdown-container :deep(blockquote.md-alert) {
  padding: 0.65rem 1rem;
}

.markdown-container :deep(.md-alert-title) {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--md-accent);
  margin-bottom: 0.35rem;
}

.markdown-container :deep(blockquote.md-alert-warning) {
  border-color: color-mix(in srgb, var(--yellow, #ffc825) 22%, transparent);
  border-left-color: var(--yellow, #ffc825);
  background-image: none;
  background-color: color-mix(in srgb, var(--yellow, #ffc825) 6%, rgba(12, 16, 22, 0.9));
}

.markdown-container :deep(blockquote.md-alert-warning .md-alert-title) {
  color: var(--yellow, #ffc825);
}

.markdown-container :deep(blockquote.md-alert-caution) {
  border-color: color-mix(in srgb, var(--light-red, #f5555d) 24%, transparent);
  border-left-color: var(--light-red, #f5555d);
  background-image: none;
  background-color: color-mix(in srgb, var(--light-red, #f5555d) 6%, rgba(12, 16, 22, 0.9));
}

.markdown-container :deep(blockquote.md-alert-caution .md-alert-title) {
  color: var(--light-red, #f5555d);
}

.markdown-container :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
  font-size: 0.82rem;
  font-family: var(--font-mono);
  line-height: 1.5;
  border: 1px solid var(--border-subtle);
}

.markdown-container :deep(th),
.markdown-container :deep(td) {
  padding: 0.52rem 0.78rem;
  border: none;
  border-bottom: 1px solid var(--border-divider);
  text-align: left;
  vertical-align: top;
}

.markdown-container :deep(th) {
  background-color: rgba(14, 19, 27, 0.95);
  background-image: var(--pattern-hatch-accent);
  border-bottom: 1px solid var(--md-accent-soft);
  color: var(--text-bright, #eef3fb);
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.markdown-container :deep(td) {
  background: rgba(8, 11, 16, 0.45);
  color: var(--text-primary);
  overflow-wrap: anywhere;
}

/* Cap the Returns column so multi-return functions wrap between tokens instead of crushing Methods */
.markdown-container :deep(td:first-child) {
  max-width: 14rem;
  white-space: normal;
  overflow-wrap: break-word;
}

.markdown-container :deep(td:first-child code) {
  display: inline-block;
  white-space: nowrap;
  margin-right: 0.25rem;
}

.markdown-container :deep(tbody tr:hover td) {
  background: var(--md-accent-subtle);
}

.markdown-container :deep(td code),
.markdown-container :deep(th code) {
  background: transparent;
  border: none;
  padding: 0;
  color: #f0f4fa;
  font-weight: 600;
  font-size: 0.92em;
}

.markdown-container :deep(hr) {
  border: none;
  border-top: 1px solid var(--border-subtle);
  margin: 1.65rem 0;
}

/* Some generated docs emit stacked `---` rules; collapse them to a single divider */
.markdown-container :deep(hr + hr) {
  display: none;
}

.markdown-container.is-docs :deep(h1) {
  font-size: 1.25rem;
  margin-top: 2.1rem;
}

@media (max-width: 640px) {
  .markdown-container :deep(table) {
    display: block;
    overflow-x: auto;
  }
}
</style>
