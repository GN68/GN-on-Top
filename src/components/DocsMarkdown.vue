<script setup lang="ts">
import { onMounted, watch } from 'vue'
import MarkdownPage from '@/components/MarkdownPage.vue'

const props = defineProps<{ content: string }>()

function scrollToHash() {
  const hash = window.location.hash
  if (!hash) return
  setTimeout(() => {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  }, 50)
}

onMounted(() => {
  scrollToHash()
})

watch(() => props.content, () => {
  scrollToHash()
})
</script>

<template>
  <MarkdownPage :content="props.content" variant="docs" />
</template>
