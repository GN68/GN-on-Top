<script setup lang="ts">
import { VueMarkdown, type CustomAttrs } from '@crazydos/vue-markdown'
import remarkGfm from 'remark-gfm'

const props = defineProps<{
  content: string
}>()

const customAttrs: CustomAttrs = {
  code: { class: ['gn-code'] },
}
</script>

<template>
  <div class="markdown-container">
    <VueMarkdown :markdown="props.content" :custom-attrs="customAttrs" :remark-plugins="[remarkGfm]" />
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
</style>
