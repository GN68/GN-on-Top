<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import type { ArchiveItem } from '@/data/archives'

const props = defineProps<{
  item: ArchiveItem
  variant: 'game' | 'tool'
}>()

const emit = defineEmits<{
  (e: 'open', item: ArchiveItem): void
  (e: 'tag-click', tag: string): void
}>()

const primaryImage = computed(() => props.item.images?.[0] || '')
const primaryLink = computed(() => props.item.links?.[0] || '')
const isExternalLink = computed(() => /^https?:\/\//i.test(primaryLink.value))

const excerpt = computed(() => {
  if (!props.item.description || props.item.description.length === 0) return ''
  const plainLines = props.item.description
    .map((line) =>
      line
        .replace(/^#+\s*/g, '')
        .replace(/[*_`~]/g, '')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .trim()
    )
    .filter((line) => line.length > 0 && !line.startsWith('|') && !line.startsWith('-'))
  return plainLines.slice(0, 2).join(' ')
})

const actionLabel = computed(() => {
  if (props.variant === 'game') {
    return primaryLink.value.toLowerCase().includes('itch.io') ? 'PLAY ON ITCH.IO' : 'PLAY GAME'
  }
  return 'LAUNCH'
})

const actionIcon = computed(() => {
  if (props.variant === 'game') {
    return primaryLink.value.toLowerCase().includes('itch.io')
      ? 'simple-icons:itchdotio'
      : 'material-symbols:sports-esports'
  }
  return 'material-symbols:open-in-new'
})

function tagColor(tag: string) {
  let hash = 0
  for (let i = 0; i < tag.length; i++) {
    hash = (hash * 31 + tag.charCodeAt(i)) | 0
  }
  const hue = Math.abs(hash) % 360
  return `hsl(${hue}, 40%, 60%)`
}
</script>

<template>
  <article
    class="showcase-card"
    :class="`variant-${variant}`"
    role="button"
    tabindex="0"
    @click="emit('open', item)"
    @keydown.enter.prevent="emit('open', item)"
    @keydown.space.prevent="emit('open', item)"
  >
    <div class="media-wrap">
      <img
        v-if="primaryImage"
        :src="primaryImage"
        :alt="item.name ? `${item.name} preview` : 'Showcase preview'"
        loading="lazy"
        class="media-img"
      />
      <div v-else class="media-placeholder" />
      <div class="media-gradient" />

      <span class="variant-badge">
        <Icon
          :icon="variant === 'game' ? 'material-symbols:sports-esports' : 'material-symbols:terminal'"
          width="13"
        />
        <span>{{ variant === 'game' ? 'GAME' : 'WEB TOOL' }}</span>
      </span>
    </div>

    <div class="card-body">
      <h3 class="card-title">{{ item.name }}</h3>

      <p v-if="excerpt" class="card-excerpt">{{ excerpt }}</p>
      <p v-else class="card-excerpt muted">
        {{ variant === 'game' ? 'Playable game project by GNanimates.' : 'Interactive browser project by GNanimates.' }}
      </p>

      <div class="card-footer">
        <div class="tag-list">
          <button
            v-for="tag in item.tags || []"
            :key="tag"
            type="button"
            class="tag-pill"
            :style="{ backgroundColor: tagColor(tag) }"
            @click.stop.prevent="emit('tag-click', tag)"
            :title="`Filter by ${tag}`"
          >
            {{ tag }}
          </button>
        </div>

        <a
          v-if="primaryLink"
          :href="primaryLink"
          :target="isExternalLink ? '_blank' : undefined"
          :rel="isExternalLink ? 'noopener noreferrer' : undefined"
          class="launch-btn"
          @click.stop
        >
          <Icon :icon="actionIcon" width="14" />
          <span>{{ actionLabel }}</span>
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.showcase-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-card, rgba(10, 13, 18, 0.88));
  background-image: var(--pattern-hatch);
  border: 1px solid var(--border-subtle, rgba(146, 161, 185, 0.18));
  border-radius: 3px;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.15s ease, transform 0.15s ease, box-shadow 0.15s ease;
  min-width: 0;
}

.showcase-card::after {
  --clr-outline: var(--white, #ffffff);
  --corner-size: 14px;
  --corner-width: 2px;
  --corner-space: -1px;

  content: '';
  position: absolute;
  inset: var(--corner-space);
  pointer-events: none;
  background:
    linear-gradient(to right, var(--clr-outline) var(--corner-width), transparent var(--corner-width)) 0 0,
    linear-gradient(to right, var(--clr-outline) var(--corner-width), transparent var(--corner-width)) 0 100%,
    linear-gradient(to left, var(--clr-outline) var(--corner-width), transparent var(--corner-width)) 100% 0,
    linear-gradient(to left, var(--clr-outline) var(--corner-width), transparent var(--corner-width)) 100% 100%,
    linear-gradient(to bottom, var(--clr-outline) var(--corner-width), transparent var(--corner-width)) 0 0,
    linear-gradient(to bottom, var(--clr-outline) var(--corner-width), transparent var(--corner-width)) 100% 0,
    linear-gradient(to top, var(--clr-outline) var(--corner-width), transparent var(--corner-width)) 0 100%,
    linear-gradient(to top, var(--clr-outline) var(--corner-width), transparent var(--corner-width)) 100% 100%;
  background-repeat: no-repeat;
  background-size: var(--corner-size) var(--corner-size);
  opacity: 0.3;
  z-index: 2;
  transition: opacity 0.15s ease;
}

.showcase-card:hover {
  border-color: rgba(153, 230, 95, 0.5);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38);
  transform: translateY(-2px);
}

.showcase-card:hover::after {
  opacity: 1;
  --clr-outline: var(--text-accent);
}

.media-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #05070a;
  border-bottom: 1px solid var(--border-divider);
}

.media-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.28s ease;
}

.showcase-card:hover .media-img {
  transform: scale(1.03);
}

.media-placeholder {
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.03);
}

.media-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(10, 13, 18, 0.8) 0%, transparent 45%);
  pointer-events: none;
}

.variant-badge {
  position: absolute;
  top: 0.55rem;
  left: 0.55rem;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.2rem 0.5rem;
  background: rgba(6, 9, 14, 0.85);
  border: 1px solid rgba(153, 230, 95, 0.35);
  border-radius: 2px;
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  color: var(--text-accent);
}

.card-body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.9rem 1rem 1rem;
  min-width: 0;
}

.card-title {
  margin: 0;
  padding: 0;
  border: none;
  font-family: var(--font-title);
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--text-bright, #e8eef8);
  text-transform: uppercase;
  letter-spacing: -0.01em;
  line-height: 1.25;
}

.card-excerpt {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.48;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-excerpt.muted {
  color: var(--text-muted);
  font-style: italic;
}

.card-footer {
  margin-top: auto;
  padding-top: 0.65rem;
  border-top: 1px solid var(--border-divider);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  flex-wrap: wrap;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  min-width: 0;
}

.tag-pill {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 600;
  line-height: 1;
  border-radius: 2px;
  padding: 0.16rem 0.38rem;
  color: #000;
  border: none;
  cursor: pointer;
  transition: transform 0.1s ease, filter 0.12s ease;
}

.tag-pill:hover {
  animation: none;
  filter: brightness(1.18);
  transform: translateY(-1px);
  color: #000;
}

.launch-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  color: #05070a;
  background: var(--text-accent);
  border: 1px solid var(--text-accent);
  border-radius: 2px;
  transition: filter 0.14s ease, transform 0.12s ease;
  flex-shrink: 0;
}

.launch-btn:hover {
  filter: brightness(1.1);
  transform: translateY(-1px);
  color: #05070a;
  opacity: 1;
}
</style>
