<script setup lang="ts">
import { VueMarkdown, type CustomAttrs } from '@crazydos/vue-markdown'
import type { PluggableList } from 'unified'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/github-dark.css'

const props = defineProps<{
  content: string
}>()

const remarkPlugins: PluggableList = [remarkGfm]
const rehypePlugins: PluggableList = [rehypeHighlight]

const customAttrs: CustomAttrs = {
  'inline-code': { class: ['gn-code'] },
}
</script>

<template>
  <div class="markdown-container">
    <VueMarkdown
      :markdown="props.content"
      :custom-attrs="customAttrs"
      :remark-plugins="remarkPlugins"
      :rehype-plugins="rehypePlugins"
    />
  </div>
</template>

<style scoped>
.markdown-container :deep(p) {
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0.5rem 0;
}

.markdown-container :deep(li) {
  color: var(--text-primary);
  margin: 0.35rem 0;
}

.markdown-container :deep(strong) {
  font-weight: 700;
  color: var(--text-accent);
}

.markdown-container :deep(h1),
.markdown-container :deep(h2),
.markdown-container :deep(h3),
.markdown-container :deep(h4) {
  font-family: var(--font-title);
  font-weight: 700;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: -0.01em;
}

.markdown-container :deep(h1) {
  font-size: 2.2rem;
  margin: 1.25rem 0 0.5rem;
}

.markdown-container :deep(h2) {
  font-size: 1.5rem;
  margin: 1rem 0 0.4rem;
}

.markdown-container :deep(h3) {
  font-size: 1.2rem;
  margin: 0.75rem 0 0.35rem;
}

.markdown-container :deep(a) {
  color: var(--text-accent);
  text-decoration: none;
}

.markdown-container :deep(a:hover) {
  opacity: 0.85;
}

/* Inline code pill */
.markdown-container :deep(:not(pre) > code) {
  font-family: var(--font-mono);
  font-size: 0.85em;
  padding: 0.15rem 0.4rem;
  border-radius: 2px;
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-subtle);
  color: var(--text-accent);
}

/* Fenced / block code */
.markdown-container :deep(pre) {
  display: block;
  background: rgba(0, 0, 0, 0.45);
  border: 1px solid var(--border-subtle);
  border-radius: 4px;
  padding: 0.85rem 1rem;
  margin: 0.85rem 0;
  overflow-x: auto;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  line-height: 1.5;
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

/* Blockquote */
.markdown-container :deep(blockquote) {
  margin: 0.75rem 0;
  padding: 0.5rem 0.85rem;
  border-left: 3px solid var(--text-accent);
  background: rgba(153, 230, 95, 0.04);
  color: var(--text-secondary);
}

.markdown-container :deep(blockquote p) {
  margin: 0.25rem 0;
}

/* Tables */
.markdown-container :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 0.85rem 0;
  font-size: 0.85rem;
  font-family: var(--font-mono);
}

.markdown-container :deep(th),
.markdown-container :deep(td) {
  padding: 0.45rem 0.75rem;
  border: 1px solid var(--border-subtle);
  text-align: left;
}

.markdown-container :deep(th) {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-primary);
  font-weight: 700;
  letter-spacing: 0.04em;
}

.markdown-container :deep(td) {
  background: rgba(0, 0, 0, 0.2);
  color: var(--text-secondary);
}

/* Horizontal rule */
.markdown-container :deep(hr) {
  border: none;
  border-top: 1px solid var(--border-subtle);
  margin: 1.25rem 0;
}
</style>
