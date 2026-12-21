<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { Icon } from '@iconify/vue'
import MarkdownPage from '@/components/MarkdownPage.vue'
import SmartLink from '@/components/utils/SmartLink.vue'
import type { ArchiveItem } from '@/data/archives'

const route = useRoute()

const props = defineProps<{
  item: ArchiveItem | null
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'tag-click', tag: string): void
  (e: 'update-description', payload: { item: ArchiveItem; description: string[] }): void
}>()

const currentImageIndex = ref(0)
const isPortrait = ref(false)
const isFullscreen = ref(false)

// Dev-only editor flag
const isDev = import.meta.env.DEV

// Edit mode state
const isEditing = ref(false)
const editText = ref('')
const isSaving = ref(false)
const saveStatus = ref<'idle' | 'saved' | 'error'>('idle')

const images = computed(() => props.item?.images || [])
const currentImage = computed(() => images.value[currentImageIndex.value] || '')

const hasDescription = computed(() => {
  return !!(props.item?.description && props.item.description.length > 0 && props.item.description.some(line => line.trim()))
})

const shouldShowDetails = computed(() => {
  return hasDescription.value || (isDev && isEditing.value)
})

const markdownContent = computed(() => {
  if (!props.item?.description) return ''
  return props.item.description.join('\n')
})

const links = computed(() => props.item?.links || [])
const tags = computed(() => props.item?.tags || [])

// Watch image change to detect portrait vs landscape
watch(
  currentImage,
  (newUrl) => {
    if (!newUrl) {
      isPortrait.value = false
      return
    }
    const img = new Image()
    img.onload = () => {
      isPortrait.value = img.naturalHeight > img.naturalWidth
    }
    img.src = newUrl
  },
  { immediate: true }
)

// Reset state when item changes or modal opens
watch(
  () => props.item,
  () => {
    currentImageIndex.value = 0
    isFullscreen.value = false
    isEditing.value = false
    saveStatus.value = 'idle'
  }
)

watch(
  () => props.isOpen,
  (open) => {
    if (open) {
      currentImageIndex.value = 0
      isFullscreen.value = route.query.fullscreen === '1' || route.query.fullscreen === 'true'
      isEditing.value = false
      saveStatus.value = 'idle'
      document.body.style.overflow = 'hidden'
    } else {
      isFullscreen.value = false
      isEditing.value = false
      document.body.style.overflow = ''
    }
  }
)

watch(
  () => route.query.fullscreen,
  (fs) => {
    if (props.isOpen && (fs === '1' || fs === 'true')) {
      isFullscreen.value = true
    }
  },
  { immediate: true }
)

function onImageLoad(e: Event) {
  const img = e.target as HTMLImageElement
  if (img && img.naturalWidth && img.naturalHeight) {
    isPortrait.value = img.naturalHeight > img.naturalWidth
  }
}

function nextImage() {
  if (images.value.length <= 1) return
  currentImageIndex.value = (currentImageIndex.value + 1) % images.value.length
}

function prevImage() {
  if (images.value.length <= 1) return
  currentImageIndex.value = (currentImageIndex.value - 1 + images.value.length) % images.value.length
}

function selectImage(index: number) {
  currentImageIndex.value = index
}

function toggleFullscreen() {
  isFullscreen.value = !isFullscreen.value
}

function closeFullscreen() {
  isFullscreen.value = false
}

function startEditing() {
  if (!isDev) return
  editText.value = (props.item?.description || []).join('\n')
  isEditing.value = true
  saveStatus.value = 'idle'
}

function cancelEditing() {
  isEditing.value = false
  saveStatus.value = 'idle'
}

async function saveDescription() {
  if (!isDev || !props.item) return
  isSaving.value = true
  saveStatus.value = 'idle'

  const rawLines = editText.value.split('\n')
  // Clean up trailing empty lines
  while (rawLines.length > 0 && rawLines[rawLines.length - 1].trim() === '') {
    rawLines.pop()
  }

  try {
    const res = await fetch('/api/save-description', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: props.item.name,
        firstImage: props.item.images?.[0],
        description: rawLines,
      }),
    })

    if (res.ok) {
      const data = await res.json()
      if (data.success) {
        props.item.description = rawLines
        emit('update-description', { item: props.item, description: rawLines })
        saveStatus.value = 'saved'
        setTimeout(() => {
          isEditing.value = false
          saveStatus.value = 'idle'
        }, 500)
        return
      }
    }
  } catch (err) {
    console.warn('Vite save endpoint not available, saving in memory:', err)
  }

  // Fallback in-memory update
  props.item.description = rawLines
  emit('update-description', { item: props.item, description: rawLines })
  saveStatus.value = 'saved'
  setTimeout(() => {
    isEditing.value = false
    saveStatus.value = 'idle'
  }, 500)
  isSaving.value = false
}

function handleClose() {
  if (isFullscreen.value) {
    isFullscreen.value = false
    return
  }
  if (isDev && isEditing.value) {
    cancelEditing()
    return
  }
  emit('close')
}

function handleKeyDown(e: KeyboardEvent) {
  if (!props.isOpen) return

  // Don't intercept arrow keys if typing inside the editor
  const target = e.target as HTMLElement
  if (isDev && target && target.tagName === 'TEXTAREA') {
    if (e.key === 'Escape') {
      cancelEditing()
    }
    return
  }

  if (e.key === 'Escape') {
    handleClose()
  } else if (e.key === 'ArrowRight') {
    nextImage()
  } else if (e.key === 'ArrowLeft') {
    prevImage()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown)
  document.body.style.overflow = ''
})

function getLinkInfo(url: string) {
  const lower = url.toLowerCase()
  if (lower.includes('itch.io')) {
    return { label: 'Play on Itch.io', icon: 'simple-icons:itchdotio' }
  }
  if (lower.includes('github.com')) {
    return { label: 'Source on GitHub', icon: 'simple-icons:github' }
  }
  if (lower.includes('modrinth.com')) {
    return { label: 'Modrinth Pack', icon: 'simple-icons:modrinth' }
  }
  if (lower.includes('ko-fi.com')) {
    return { label: 'View on Ko-fi', icon: 'simple-icons:kofi' }
  }
  if (lower.includes('discord.com')) {
    return { label: 'Discord Post', icon: 'simple-icons:discord' }
  }
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
    return { label: 'Watch on YouTube', icon: 'simple-icons:youtube' }
  }
  if (/\.(png|jpe?g|webp|gif)$/i.test(lower)) {
    return { label: 'Full Resolution', icon: 'material-symbols:image-outline' }
  }
  if (url.startsWith('/')) {
    return { label: 'Launch Web App', icon: 'material-symbols:rocket-launch' }
  }
  return { label: 'Open Link', icon: 'material-symbols:open-in-new' }
}

function isExternalAssetLink(url: string) {
  return url.startsWith('http') || /\.(png|jpe?g|webp|gif)$/i.test(url)
}

function getTagColor(tag: string) {
  let hash = 0
  for (let i = 0; i < tag.length; i++) {
    hash = (hash * 31 + tag.charCodeAt(i)) | 0
  }
  const hue = Math.abs(hash) % 360
  return `hsl(${hue}, 40%, 60%)`
}
</script>

<template>
  <!-- Main Modal Overlay -->
  <Transition name="modal-fade">
    <div
      v-if="isOpen && item"
      class="preview-overlay"
      @click.self="handleClose"
    >
      <div
        class="preview-dialog gn-section-box"
        :class="{
          'layout-pure-image': !shouldShowDetails,
          'layout-portrait': shouldShowDetails && isPortrait,
          'layout-landscape': shouldShowDetails && !isPortrait,
        }"
      >
        <!-- Modal Top Industrial Bar -->
        <header class="dialog-header">
          <div class="dialog-header-left">
            <span class="dialog-badge">PREVIEW</span>
            <h2 class="dialog-title">{{ item.name || 'ARCHIVE ITEM' }}</h2>
          </div>

          <div class="dialog-header-actions">
            <!-- Edit Button (Dev Only) -->
            <button
              v-if="isDev"
              type="button"
              class="mini-edit-btn"
              @click="startEditing"
              title="Edit description"
            >
              <Icon icon="material-symbols:edit-outline" width="13" />
            </button>
            <!-- Fullscreen Button -->
            <button
              v-if="currentImage"
              type="button"
              class="dialog-icon-btn"
              @click="toggleFullscreen"
              title="Fullscreen image"
              aria-label="Fullscreen image"
            >
              <Icon icon="material-symbols:fullscreen" width="18" />
            </button>

            <!-- Close Button -->
            <button
              type="button"
              class="dialog-close-btn"
              @click="handleClose"
              title="Close preview (Esc)"
              aria-label="Close preview"
            >
              <Icon icon="material-symbols:close" width="20" />
            </button>
          </div>
        </header>

        <!-- Dialog Main Body -->
        <div class="dialog-body">
          <!-- Image Section with Carousel -->
          <div class="image-section">
            <div
              class="image-viewport"
              @click="toggleFullscreen"
              title="Click to view fullscreen"
            >
              <img
                v-if="currentImage"
                :src="currentImage"
                class="main-preview-img"
                :alt="item.name || 'Archive Image'"
                @load="onImageLoad"
              />

              <!-- Fullscreen hint badge -->
              <span class="fullscreen-hint">
                <Icon icon="material-symbols:fullscreen" width="14" />
                <span>FULLSCREEN</span>
              </span>

              <!-- Carousel Navigation Buttons -->
              <div v-if="images.length > 1" class="carousel-nav-layer" @click.stop>
                <button
                  type="button"
                  class="carousel-arrow-btn prev-btn"
                  @click="prevImage"
                  title="Previous image (Left Arrow)"
                  aria-label="Previous image"
                >
                  <Icon icon="material-symbols:chevron-left" width="26" />
                </button>
                <button
                  type="button"
                  class="carousel-arrow-btn next-btn"
                  @click="nextImage"
                  title="Next image (Right Arrow)"
                  aria-label="Next image"
                >
                  <Icon icon="material-symbols:chevron-right" width="26" />
                </button>
              </div>

              <!-- Carousel Counter Pill -->
              <span v-if="images.length > 1" class="carousel-counter-badge">
                {{ currentImageIndex + 1 }} / {{ images.length }}
              </span>
            </div>

            <!-- Thumbnail Carousel Strip -->
            <div v-if="images.length > 1" class="carousel-thumbs-row">
              <button
                v-for="(imgSrc, idx) in images"
                :key="imgSrc"
                type="button"
                class="carousel-thumb-item"
                :class="{ 'is-active': idx === currentImageIndex }"
                @click="selectImage(idx)"
              >
                <img :src="imgSrc" alt="" />
              </button>
            </div>
          </div>

          <!-- Description & Details Section (if present or currently editing) -->
          <div v-if="shouldShowDetails" class="details-section">
            <!-- Tags Row -->
            <div v-if="tags.length > 0" class="details-tags-row">
              <button
                v-for="t in tags"
                :key="t"
                type="button"
                class="modal-tag-chip"
                :style="{ backgroundColor: getTagColor(t) }"
                @click="$emit('tag-click', t); handleClose()"
                :title="`Filter by ${t}`"
              >
                {{ t }}
              </button>
            </div>

            <!-- Links Row -->
            <div v-if="links.length > 0" class="details-links-row">
              <component
                :is="isExternalAssetLink(link) ? 'a' : SmartLink"
                v-for="link in links"
                :key="link"
                :href="isExternalAssetLink(link) ? link : undefined"
                :to="!isExternalAssetLink(link) ? link : undefined"
                :target="isExternalAssetLink(link) ? '_blank' : undefined"
                :rel="isExternalAssetLink(link) ? 'noopener noreferrer' : undefined"
                class="modal-action-btn"
              >
                <Icon :icon="getLinkInfo(link).icon" width="16" />
                <span>{{ getLinkInfo(link).label }}</span>
                <Icon v-if="isExternalAssetLink(link)" icon="material-symbols:arrow-outward" width="13" class="btn-arrow" />
              </component>
            </div>
            
            <!-- Edit Mode: Multi-line Textarea (Dev Only) -->
            <div v-if="isDev && isEditing" class="edit-description-box">
              <textarea
                v-model="editText"
                class="edit-textarea"
                placeholder="Doner Kebab"
                rows="10"
                spellcheck="false"
              ></textarea>

              <div class="edit-actions-row">
                <button
                  type="button"
                  class="edit-save-btn"
                  :class="{ 'is-saved': saveStatus === 'saved' }"
                  :disabled="isSaving"
                  @click="saveDescription"
                >
                  <Icon :icon="saveStatus === 'saved' ? 'material-symbols:check' : 'material-symbols:save'" width="16" />
                  <span>{{ saveStatus === 'saved' ? 'SAVED TO FILE!' : (isSaving ? 'SAVING...' : 'SAVE') }}</span>
                </button>

                <button
                  type="button"
                  class="edit-cancel-btn"
                  @click="cancelEditing"
                >
                  CANCEL
                </button>
              </div>
            </div>

            <!-- View Mode: Markdown Content -->
            <div v-else class="details-markdown-wrap">
              <h1>{{ item.name || 'ARCHIVE ITEM' }}</h1>
              <MarkdownPage :content="markdownContent" />
            </div>
          </div>

          <!-- Pure Image Bottom Bar (when no description and not editing, but has links, tags, or add button) -->
          <div v-else class="pure-image-footer">
            <div v-if="tags.length > 0" class="details-tags-row">
              <button
                v-for="t in tags"
                :key="t"
                type="button"
                class="modal-tag-chip"
                :style="{ backgroundColor: getTagColor(t) }"
                @click="$emit('tag-click', t); handleClose()"
                :title="`Filter by ${t}`"
              >
                {{ t }}
              </button>
            </div>

            <div class="pure-image-actions-row">

              <div v-if="links.length > 0" class="details-links-row no-border">
                <component
                  :is="isExternalAssetLink(link) ? 'a' : SmartLink"
                  v-for="link in links"
                  :key="link"
                  :href="isExternalAssetLink(link) ? link : undefined"
                  :to="!isExternalAssetLink(link) ? link : undefined"
                  :target="isExternalAssetLink(link) ? '_blank' : undefined"
                  :rel="isExternalAssetLink(link) ? 'noopener noreferrer' : undefined"
                  class="modal-action-btn"
                >
                  <Icon :icon="getLinkInfo(link).icon" width="16" />
                  <span>{{ getLinkInfo(link).label }}</span>
                  <Icon v-if="isExternalAssetLink(link)" icon="material-symbols:arrow-outward" width="13" class="btn-arrow" />
                </component>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>

  <!-- Fullscreen Lightbox Overlay -->
  <Transition name="fullscreen-fade">
    <div
      v-if="isFullscreen && currentImage"
      class="fullscreen-lightbox"
      @click="closeFullscreen"
    >
      <button
        type="button"
        class="fullscreen-close-btn"
        @click.stop="closeFullscreen"
        title="Exit Fullscreen (Esc)"
        aria-label="Exit Fullscreen"
      >
        <Icon icon="material-symbols:close" width="28" />
      </button>

      <!-- Carousel arrows in fullscreen -->
      <button
        v-if="images.length > 1"
        type="button"
        class="fullscreen-arrow prev"
        @click.stop="prevImage"
        title="Previous image"
      >
        <Icon icon="material-symbols:chevron-left" width="38" />
      </button>

      <img
        :src="currentImage"
        class="fullscreen-image"
        alt=""
        @click.stop="closeFullscreen"
        title="Click to exit fullscreen"
      />

      <button
        v-if="images.length > 1"
        type="button"
        class="fullscreen-arrow next"
        @click.stop="nextImage"
        title="Next image"
      >
        <Icon icon="material-symbols:chevron-right" width="38" />
      </button>

      <!-- Fullscreen footer info -->
      <div class="fullscreen-caption" @click.stop>
        <span class="caption-title">{{ item?.name || 'Archive Image' }}</span>
        <span v-if="images.length > 1" class="caption-count">
          {{ currentImageIndex + 1 }} / {{ images.length }}
        </span>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
/* Modal Fade Transitions */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.fullscreen-fade-enter-active,
.fullscreen-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fullscreen-fade-enter-from,
.fullscreen-fade-leave-to {
  opacity: 0;
}

/* Backdrop */
.preview-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
  background-image: var(--pattern-hatch);
  background-color: rgba(19, 19, 19, 0.774);

  overflow-y: auto;
}

/* Modal Dialog Box */
.preview-dialog {
  position: relative;
  width: 100%;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-surface, #0f1318);
  background-image: var(--pattern-hatch);
  border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.18));
  border-radius: 4px;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.7);
  padding: 0 !important;
  overflow: hidden;
  box-sizing: border-box;
}

/* Header */
.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 1.25rem;
  background: rgba(0, 0, 0, 0.45);
  border-bottom: 1px solid var(--border-divider, rgba(255, 255, 255, 0.1));
  flex-shrink: 0;
}

.dialog-header-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.dialog-badge {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 0.2rem 0.45rem;
  background-color: var(--bg-card, #161b22);
  border: 1px solid var(--border-accent, #90ff80);
  color: var(--text-accent, #90ff80);
  border-radius: 2px;
  line-height: 1;
}

.dialog-title {
  margin: 0;
  font-family: var(--font-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-primary);
  text-transform: uppercase;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dialog-header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dialog-icon-btn,
.dialog-close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  background: none;
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.12s ease;
}

.dialog-icon-btn:hover {
  border-color: var(--text-accent);
  color: var(--text-accent);
}

.edit-pen-btn:hover,
.edit-pen-btn.is-active {
  border-color: var(--text-accent);
  color: var(--text-accent);
  background: rgba(144, 255, 128, 0.1);
}

.dialog-close-btn:hover {
  border-color: var(--light-red, #ff5560);
  color: var(--light-red, #ff5560);
  background: rgba(255, 85, 96, 0.1);
}

/* Dialog Body */
.dialog-body {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

/* Layout 1: Pure Image (no description) */
.layout-pure-image {
  max-width: 58rem;
}

.layout-pure-image .dialog-body {
  flex-direction: column;
}

.layout-pure-image .image-section {
  width: 100%;
  max-height: 78vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.5);
  padding: 1rem;
}

.layout-pure-image .main-preview-img {
  max-height: 70vh;
  max-width: 100%;
  object-fit: contain;
}

/* Layout 2: Portrait (Side-by-Side: Left Image, Right Description) */
.layout-portrait {
  max-width: 74rem;
}

.layout-portrait .dialog-body {
  flex-direction: row;
}

.layout-portrait .image-section {
  width: 48%;
  flex-shrink: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-right: 1px solid var(--border-divider, rgba(255, 255, 255, 0.1));
  padding: 1.25rem;
}

.layout-portrait .main-preview-img {
  max-height: 72vh;
  max-width: 100%;
  object-fit: contain;
}

.layout-portrait .details-section {
  width: 52%;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  overflow-y: auto;
  max-height: 80vh;
}

/* Layout 3: Landscape (Stacked: Top Image, Bottom Description) */
.layout-landscape {
  max-width: 58rem;
}

.layout-landscape .dialog-body {
  flex-direction: column;
  overflow-y: auto;
  max-height: 84vh;
}

.layout-landscape .image-section {
  width: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-bottom: 1px solid var(--border-divider, rgba(255, 255, 255, 0.1));
  padding: 1rem;
}

.layout-landscape .main-preview-img {
  max-height: 48vh;
  max-width: 100%;
  object-fit: contain;
}

.layout-landscape .details-section {
  width: 100%;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
}

/* Image Viewport & Carousel */
.image-viewport {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 14rem;
  cursor: zoom-in;
  user-select: none;
}

.main-preview-img {
  display: block;
  border-radius: 2px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  transition: transform 0.15s ease;
}

.image-viewport:hover .fullscreen-hint {
  opacity: 1;
}

.fullscreen-hint {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.55rem;
  background: rgba(0, 0, 0, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 2px;
  color: #fff;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
}

/* Carousel Overlay Navigation */
.carousel-nav-layer {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 0.5rem;
  pointer-events: none;
}

.carousel-arrow-btn {
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.4rem;
  height: 2.4rem;
  background: rgba(10, 13, 18, 0.82);
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  color: var(--text-primary);
  cursor: pointer;
  transition: all 0.12s ease;
}

.carousel-arrow-btn:hover {
  background: var(--bg-card);
  border-color: var(--text-accent);
  color: var(--text-accent);
  transform: scale(1.06);
}

.carousel-counter-badge {
  position: absolute;
  bottom: 0.75rem;
  left: 0.75rem;
  background: rgba(0, 0, 0, 0.8);
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  padding: 0.2rem 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-secondary);
  letter-spacing: 0.05em;
  pointer-events: none;
}

/* Carousel Thumbnails Row */
.carousel-thumbs-row {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;
  max-width: 100%;
  overflow-x: auto;
  padding: 0.25rem 0.5rem;
}

.carousel-thumb-item {
  width: 3.2rem;
  height: 3.2rem;
  padding: 0;
  background: none;
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  overflow: hidden;
  cursor: pointer;
  flex-shrink: 0;
  opacity: 0.6;
  transition: all 0.12s ease;
}

.carousel-thumb-item:hover {
  opacity: 1;
  border-color: var(--text-primary);
}

.carousel-thumb-item.is-active {
  opacity: 1;
  border-color: var(--text-accent);
  box-shadow: 0 0 8px rgba(144, 255, 128, 0.35);
}

.carousel-thumb-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Details Section */
.details-section {
  box-sizing: border-box;
}

.details-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 0.85rem;
}

.modal-tag-chip {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  line-height: 1;
  border-radius: 2px;
  padding: 0.22rem 0.5rem;
  color: #000;
  white-space: nowrap;
  border: none;
  cursor: pointer;
  outline: none;
  transition: filter 0.12s ease, transform 0.1s ease;
}

.modal-tag-chip:hover {
  filter: brightness(1.2);
  transform: translateY(-1px);
}

/* Edit Description Box */
.edit-description-box {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid var(--border-subtle);
  border-radius: 4px;
  padding: 0.85rem;
}

.edit-header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid var(--border-divider, rgba(255, 255, 255, 0.08));
}

.edit-title-wrap {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.edit-icon {
  color: var(--text-accent);
}

.edit-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-primary);
}

.edit-hint {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--text-muted);
}

.edit-textarea {
  width: 100%;
  box-sizing: border-box;
  background-color: rgba(6, 9, 13, 0.95);
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 0.82rem;
  line-height: 1.5;
  padding: 0.75rem 0.85rem;
  resize: vertical;
  min-height: 10.5rem;
  outline: none;
  transition: border-color 0.12s ease;
}

.edit-textarea:focus {
  border-color: var(--text-accent);
  box-shadow: 0 0 10px rgba(144, 255, 128, 0.2);
}

.edit-actions-row {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.edit-save-btn {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 1rem;
  background-color: var(--text-accent);
  border: 1px solid var(--text-accent);
  border-radius: 2px;
  color: #000;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.12s ease;
}

.edit-save-btn:hover:not(:disabled) {
  filter: brightness(1.15);
  transform: translateY(-1px);
}

.edit-save-btn.is-saved {
  background-color: #4ade80;
  border-color: #4ade80;
}

.edit-cancel-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.45rem 0.85rem;
  background: none;
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.12s ease;
}

.edit-cancel-btn:hover {
  border-color: var(--text-primary);
  color: var(--text-primary);
}

/* Markdown Description */
.details-markdown-wrap {
  flex: 1 1 auto;
  margin-bottom: 1.25rem;
  line-height: 1.6;
  color: var(--text-primary);
}

.desc-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.4rem;
  padding-bottom: 0.3rem;
  border-bottom: 1px solid var(--border-divider, rgba(255, 255, 255, 0.08));
}

.desc-section-tag {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.mini-edit-btn {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  background: none;
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  padding: 0.15rem 0.45rem;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.12s ease;
  width: 2.5rem;
  height: 2rem;
}

.mini-edit-btn:hover {
  border-color: var(--text-accent);
  color: var(--text-accent);
  background: rgba(144, 255, 128, 0.08);
}

.details-markdown-wrap :deep(h1),
.details-markdown-wrap :deep(h2),
.details-markdown-wrap :deep(h3) {
  margin-top: 0.4rem;
  margin-bottom: 0.4rem;
  color: var(--text-bright, #fff);
  border-bottom: 1px solid var(--border-divider);
  padding-bottom: 0.25rem;
}

.details-markdown-wrap :deep(ul) {
  padding-left: 1.25rem;
  margin: 0.4rem 0;
}

.details-markdown-wrap :deep(li) {
  margin: 0.2rem 0;
  color: var(--text-secondary);
}

.details-links-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border-divider, rgba(255, 255, 255, 0.08));
}

.details-links-row.no-border {
  border-top: none;
  padding-top: 0;
  margin-top: 0;
}

.modal-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.9rem;
  background-color: var(--bg-card, #13171f);
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.12s ease;
}

.modal-action-btn:hover {
  background-color: rgba(144, 255, 128, 0.1);
  border-color: var(--text-accent);
  color: var(--text-accent);
  transform: translateY(-1px);
}

.btn-arrow {
  opacity: 0.6;
}

/* Pure Image Footer */
.pure-image-footer {
  padding: 0.9rem 1.25rem;
  background: rgba(0, 0, 0, 0.4);
  border-top: 1px solid var(--border-divider);
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.pure-image-actions-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.add-desc-quick-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.85rem;
  background-color: var(--bg-card, #13171f);
  border: 1px dashed var(--border-subtle);
  border-radius: 2px;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.12s ease;
}

.add-desc-quick-btn:hover {
  border-color: var(--text-accent);
  border-style: solid;
  color: var(--text-accent);
  background: rgba(144, 255, 128, 0.08);
}

/* Fullscreen Lightbox */
.fullscreen-lightbox {
  position: fixed;
  inset: 0;
  z-index: 100000;
  background: rgba(0, 0, 0, 0.96);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: zoom-out;
}

.fullscreen-image {
  max-width: 95vw;
  max-height: 92vh;
  object-fit: contain;
  border-radius: 2px;
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.9);
  cursor: zoom-out;
}

.fullscreen-close-btn {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  width: 3rem;
  height: 3rem;
  background: rgba(10, 13, 18, 0.8);
  border: 1px solid var(--border-subtle);
  border-radius: 4px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.12s ease;
}

.fullscreen-close-btn:hover {
  background: rgba(255, 85, 96, 0.2);
  border-color: var(--light-red, #ff5560);
  color: var(--light-red, #ff5560);
}

.fullscreen-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 3.5rem;
  height: 4.5rem;
  background: rgba(10, 13, 18, 0.7);
  border: 1px solid var(--border-subtle);
  border-radius: 4px;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.12s ease;
}

.fullscreen-arrow:hover {
  background: rgba(144, 255, 128, 0.15);
  border-color: var(--text-accent);
  color: var(--text-accent);
}

.fullscreen-arrow.prev {
  left: 1.5rem;
}

.fullscreen-arrow.next {
  right: 1.5rem;
}

.fullscreen-caption {
  position: absolute;
  bottom: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(10, 13, 18, 0.85);
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  padding: 0.4rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-primary);
}

.caption-count {
  color: var(--text-accent);
  font-weight: 700;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .layout-portrait .dialog-body {
    flex-direction: column;
    overflow-y: auto;
  }

  .layout-portrait .image-section,
  .layout-portrait .details-section {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--border-divider);
    max-height: none;
  }

  .layout-portrait .main-preview-img {
    max-height: 45vh;
  }

  .preview-dialog {
    max-height: 94vh;
  }
}
</style>
