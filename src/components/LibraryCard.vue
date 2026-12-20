<script setup lang="ts">
import { ref } from 'vue'
import { Icon } from '@iconify/vue'
import { downloadLibrary, type FiguraLibrary } from '@/services/figuraLibraries'

const props = defineProps<{
  library: FiguraLibrary
}>()

const emit = defineEmits<{
  (e: 'open', library: FiguraLibrary): void
  (e: 'tag-click', tag: string): void
}>()

const isDownloading = ref(false)
const downloadDone = ref(false)
const downloadProgress = ref('')

function tagColor(tag: string) {
  let hash = 0
  for (let i = 0; i < tag.length; i++) {
    hash = (hash * 31 + tag.charCodeAt(i)) | 0
  }
  const hue = Math.abs(hash) % 360
  return `hsl(${hue}, 40%, 60%)`
}

async function handleInstantDownload(e: Event) {
  e.stopPropagation()
  if (isDownloading.value) return
  isDownloading.value = true
  downloadDone.value = false
  downloadProgress.value = ''

  try {
    await downloadLibrary(props.library, (loaded, total) => {
      downloadProgress.value = total > 1 ? `${loaded}/${total}` : '...'
    })
    downloadDone.value = true
    setTimeout(() => {
      downloadDone.value = false
    }, 1800)
  } catch (err) {
    console.error('Library download failed:', err)
  } finally {
    isDownloading.value = false
    downloadProgress.value = ''
  }
}
</script>

<template>
  <article
    class="lib-card"
    :class="{ 'is-featured': library.featured }"
    role="button"
    tabindex="0"
    @click="emit('open', library)"
    @keydown.enter.prevent="emit('open', library)"
    @keydown.space.prevent="emit('open', library)"
  >
    <div class="lib-icon-box" :class="{ 'has-preview': !!library.previewImage }">
      <img
        v-if="library.previewImage"
        :src="library.previewImage"
        :alt="`${library.name} preview`"
        loading="lazy"
        class="lib-preview-img"
      />
      <div v-else class="lib-fallback-icon">
        <Icon :icon="library.featured ? 'material-symbols:widgets-outline' : 'simple-icons:lua'" :width="library.featured ? 28 : 26" />
      </div>
    </div>

    <div class="lib-body">
      <div class="lib-title-row">
        <h3 class="lib-title">{{ library.name }}</h3>
        <span v-if="library.badge" class="lib-badge-pill">
          {{ library.badge }}
        </span>
        <span v-if="library.version" class="lib-file-pill">
          v{{ library.version }}
        </span>
        <span v-else-if="library.files.length > 0" class="lib-file-pill">
          {{ library.files.length }} {{ library.files.length === 1 ? 'FILE' : 'FILES' }}
        </span>
        <span v-if="library.dependencies.length > 0" class="lib-dep-pill" :title="`Requires: ${library.dependencies.join(', ')}`">
          +{{ library.dependencies.length }} {{ library.dependencies.length === 1 ? 'DEP' : 'DEPS' }}
        </span>
      </div>

      <p v-if="library.description" class="lib-desc">
        {{ library.description }}
      </p>
      <div v-else class="lib-meta">
        <span>{{ library.luaFileCount }} .lua</span>
        <span class="meta-dot">·</span>
        <span>{{ library.readmePath ? 'README' : 'no readme' }}</span>
        <template v-if="library.hasBlockbench">
          <span class="meta-dot">·</span>
          <span>.bbmodel</span>
        </template>
      </div>

      <div class="lib-tags">
        <button
          v-for="tag in library.tags"
          :key="tag"
          type="button"
          class="lib-tag"
          :style="{ backgroundColor: tagColor(tag) }"
          @click.stop.prevent="emit('tag-click', tag)"
          :title="`Filter by ${tag}`"
        >
          {{ tag }}
        </button>
      </div>
    </div>

    <div class="lib-actions" @click.stop>
      <button
        v-if="library.files.length > 0"
        type="button"
        class="lib-action-btn primary"
        :class="{ 'is-done': downloadDone }"
        :disabled="isDownloading"
        @click="handleInstantDownload"
        :title="library.files.length === 1 ? 'Download Lua file' : 'Download folder as ZIP'"
      >
        <Icon
          :icon="
            downloadDone
              ? 'material-symbols:check-small'
              : isDownloading
                ? 'material-symbols:progress-activity'
                : 'material-symbols:download'
          "
          width="16"
          :class="{ spin: isDownloading }"
        />
        <span>
          {{
            downloadDone
              ? 'SAVED'
              : isDownloading
                ? downloadProgress || '...'
                : library.files.length === 1
                  ? 'LUA'
                  : 'ZIP'
          }}
        </span>
      </button>

      <a
        v-else-if="library.templateUrl"
        :href="library.templateUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="lib-action-btn primary"
        title="Open starter template on GitHub"
      >
        <Icon icon="material-symbols:rocket-launch-outline" width="14" />
        <span>TEMPLATE</span>
      </a>

      <a
        :href="library.githubUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="lib-action-btn"
        title="Open repository on GitHub"
        aria-label="Open repository on GitHub"
      >
        <Icon icon="simple-icons:github" width="14" />
        <span>{{ library.featured ? 'REPO' : 'GIT' }}</span>
      </a>
    </div>
  </article>
</template>

<style scoped>
.lib-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.8rem;
  background-color: var(--bg-card, rgba(10, 13, 18, 0.88));
  background-image: var(--pattern-hatch);
  border: 1px solid var(--border-subtle, rgba(146, 161, 185, 0.18));
  border-radius: 3px;
  cursor: pointer;
  transition: border-color 0.14s ease, background-color 0.14s ease, transform 0.14s ease, box-shadow 0.14s ease;
  min-width: 0;
}

.lib-card::after {
  --clr-outline: var(--white, #ffffff);
  --corner-size: 12px;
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
  transition: opacity 0.14s ease;
}

.lib-card:hover {
  background-color: var(--bg-card-hover, rgba(16, 21, 29, 0.94));
  border-color: rgba(153, 230, 95, 0.45);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.32);
}

.lib-card:hover::after {
  opacity: 1;
  --clr-outline: var(--text-accent);
}

.lib-card.is-featured {
  grid-column: 1 / -1;
  padding: 0.9rem 1.05rem;
  background-color: rgba(14, 19, 27, 0.94);
  background-image: var(--pattern-hatch-accent);
  border-color: color-mix(in srgb, var(--text-accent) 32%, transparent);
  border-left: 4px solid var(--text-accent);
}

.lib-card.is-featured .lib-icon-box {
  width: 3.6rem;
  height: 3.6rem;
  border-color: color-mix(in srgb, var(--text-accent) 35%, transparent);
  background: color-mix(in srgb, var(--text-accent) 10%, #05070a);
}

.lib-card.is-featured .lib-title {
  font-size: 1.2rem;
}

.lib-card.is-featured .lib-desc {
  font-size: 0.82rem;
  -webkit-line-clamp: 3;
}

.lib-card.is-featured .lib-actions {
  flex-direction: row;
  gap: 0.45rem;
}

.lib-card.is-featured .lib-action-btn {
  height: 2rem;
  padding: 0 0.78rem;
}

.lib-badge-pill {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #05070a;
  background: var(--text-accent);
  border-radius: 1px;
  padding: 0.12rem 0.4rem;
}

.lib-icon-box {
  width: 3.15rem;
  height: 3.15rem;
  flex-shrink: 0;
  border-radius: 3px;
  border: 1px solid var(--border-subtle);
  background: rgba(153, 230, 95, 0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  color: var(--text-accent);
}

.lib-icon-box.has-preview {
  background: #05070a;
}

.lib-preview-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 0.2rem;
  display: block;
}

.lib-fallback-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
}

.lib-body {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.lib-title-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}

.lib-title {
  margin: 0;
  padding: 0;
  border: none;
  font-family: var(--font-title);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--text-bright, #e8eef8);
  text-transform: uppercase;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lib-file-pill {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-divider);
  border-radius: 2px;
  padding: 0.1rem 0.35rem;
}

.lib-dep-pill {
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--text-accent) 28%, transparent);
  border-radius: 2px;
  padding: 0.1rem 0.35rem;
}

.lib-desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.76rem;
  line-height: 1.38;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.lib-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.3rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-secondary);
}

.meta-dot {
  color: rgba(146, 161, 185, 0.4);
}

.lib-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 0.15rem;
}

.lib-tag {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.63rem;
  font-weight: 600;
  line-height: 1;
  border-radius: 2px;
  padding: 0.16rem 0.38rem;
  color: #000;
  border: none;
  cursor: pointer;
  transition: transform 0.1s ease, filter 0.12s ease;
}

.lib-tag:hover {
  animation: none;
  filter: brightness(1.18);
  transform: translateY(-1px);
  color: #000;
}

.lib-actions {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex-shrink: 0;
}

.lib-action-btn {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;
  height: 1.75rem;
  min-width: 4.1rem;
  padding: 0 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--text-primary);
  background: rgba(14, 18, 24, 0.92);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  cursor: pointer;
  transition: all 0.12s ease;
}

.lib-action-btn:hover {
  animation: buttonPress 0.2s;
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 8%, rgba(14, 18, 24, 0.92));
  opacity: 1;
}

.lib-action-btn.primary {
  color: var(--text-accent);
  border-color: color-mix(in srgb, var(--text-accent) 45%, transparent);
  background: color-mix(in srgb, var(--text-accent) 10%, rgba(14, 18, 24, 0.92));
}

.lib-action-btn.primary:hover,
.lib-action-btn.primary.is-done {
  animation: buttonPress 0.2s;
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 20%, rgba(14, 18, 24, 0.92));
}

.lib-action-btn:disabled {
  opacity: 0.65;
  cursor: wait;
}

.spin {
  animation: lib-spin 0.9s linear infinite;
}

@keyframes lib-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 600px) {
  .lib-card {
    flex-wrap: wrap;
    padding: 0.75rem;
  }

  .lib-actions {
    flex-direction: row;
    width: 100%;
    padding-top: 0.35rem;
    border-top: 1px solid var(--border-divider);
  }

  .lib-action-btn {
    flex: 1 1 0;
  }
}
</style>
