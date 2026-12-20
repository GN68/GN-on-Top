<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title?: string
  images?: string[]
  img?: string
  links?: string[]
  tags?: string[]
  description?: string[]
  desc?: string
  id?: string
}>()

defineEmits<{
  (e: 'tag-click', tag: string): void
  (e: 'click'): void
}>()

const primaryImage = computed(() => {
  if (props.images && props.images.length > 0) return props.images[0]
  return props.img || ''
})

const hasContent = computed(() => !!props.title)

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
  <div
    class="card"
    :class="{
      'image-only': !hasContent,
    }"
    role="button"
    tabindex="0"
    @click="$emit('click')"
    @keydown.enter.prevent="$emit('click')"
    @keydown.space.prevent="$emit('click')"
  >
    <div class="thumbnail-wrap">
      <img
        v-if="primaryImage"
        :src="primaryImage"
        loading="lazy"
        class="thumbnail"
        :alt="title ? `${title} preview` : 'Archive item by GN'"
      />
      <div v-else class="thumbnail" />

      <span v-if="images && images.length > 1" class="image-count-badge">
        {{ images.length }} IMGS
      </span>
    </div>

    <div v-if="hasContent" class="card-content">
      <h3 v-if="title" class="title">
        {{ title }}
      </h3>

      <div class="tag-list">
        <button
          v-for="item in tags"
          :key="item"
          type="button"
          class="tag"
          :style="{ backgroundColor: tagColor(item) }"
          @click.stop.prevent="$emit('tag-click', item)"
          :title="`Filter by ${item}`"
        >
          {{ item }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  color: var(--clr-text);
  border-radius: 2px;
  height: 25.5rem;
  width: 100%;
  min-width: 0;

  display: flex;
  position: relative;
  flex-direction: column;
  justify-content: flex-start;
  box-sizing: border-box;

  background-color: var(--bg-card, rgba(10, 13, 18, 0.88));
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.15));

  transition: all 0.12s ease-in-out;
  cursor: pointer;
  user-select: none;
}

.tag {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 600;
  line-height: 1;
  border-radius: 2px;
  padding: 0.15rem 0.35rem;
  color: #000;
  white-space: nowrap;
  border: none;
  cursor: pointer;
  outline: none;
  transition: transform 0.1s ease, filter 0.12s ease;
}

.tag:hover {
  filter: brightness(1.2);
  transform: translateY(-1px);
}

.tag:active {
  transform: translateY(0);
}

.tag-list {
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
  margin-top: auto;
  padding-top: 0.35rem;
  width: 100%;
  min-width: 0;
  max-height: 2.2rem;
  overflow: hidden;
}

.card:hover {
  color: var(--text-bright, #ffffff);
  border-color: rgba(255, 255, 255, 0.35);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
}

.card::after {
  --clr-outline: var(--white);
  --corner-size: 16px;
  --corner-width: 2px;
  --corner-space: -1px;

  content: "";
  position: absolute;
  top: var(--corner-space);
  left: var(--corner-space);
  bottom: var(--corner-space);
  right: var(--corner-space);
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
  z-index: 2;
  opacity: 0.35;
  transition: all 0.12s ease-in-out;
}

.card:hover::after {
  opacity: 1;
  --clr-outline: var(--text-accent);
}

/* Thumbnail */
.thumbnail-wrap {
  position: relative;
  width: 100%;
  height: calc(100% - 5rem);
  min-height: 68%;
  overflow: hidden;
}

.thumbnail {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  background-size: cover;
  background-position: center;
  z-index: 0;
  border-bottom: 1px solid var(--border-divider, rgba(255, 255, 255, 0.08));
  display: block;
}

.card.image-only {
  height: 20rem;
}

.card.image-only .thumbnail-wrap,
.card.image-only .thumbnail {
  height: 100%;
  border-bottom: none;
}

.image-count-badge {
  position: absolute;
  top: 0.45rem;
  right: 0.45rem;
  padding: 0.15rem 0.4rem;
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 2px;
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.05em;
  pointer-events: none;
  z-index: 1;
}

/* Content */
.card-content {
  width: 100%;
  min-width: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;

  padding: 0.55rem 0.65rem 0.55rem 0.65rem;
  overflow: hidden;
  box-sizing: border-box;
}

.title {
  margin: 0;
  display: block;
  z-index: 1;
  width: 100%;
  min-width: 0;
}

h3.title {
  font-family: var(--font-title);
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: var(--text-primary);
  margin: 0;
  width: 100%;
  min-width: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  border-bottom: none;
  padding: 0;
}
</style>
