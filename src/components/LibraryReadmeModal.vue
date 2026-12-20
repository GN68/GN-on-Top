<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { Icon } from '@iconify/vue'
import MarkdownPage from '@/components/MarkdownPage.vue'
import {
  downloadLibrary,
  fetchLibraryReadme,
  resolveLibraryDependencies,
  type FiguraLibrary,
  type LibraryDocTab,
} from '@/services/figuraLibraries'

const props = defineProps<{
  library: FiguraLibrary | null
  allLibraries?: FiguraLibrary[]
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'tag-click', tag: string): void
  (e: 'select-library', library: FiguraLibrary): void
}>()

const readmeContent = ref('')
const isLoading = ref(false)
const loadError = ref('')
const isGeneratedFallback = ref(false)

const isDownloading = ref(false)
const downloadDone = ref(false)
const downloadProgress = ref('')
const depDownloading = ref<Record<string, boolean>>({})
const depDownloaded = ref<Record<string, boolean>>({})
const activeDocId = ref<string | null>(null)
const modalBodyRef = ref<HTMLElement | null>(null)

const resolvedDependencies = computed<FiguraLibrary[]>(() =>
  resolveLibraryDependencies(props.library, props.allLibraries || [])
)

const activeDoc = computed<LibraryDocTab | null>(() => {
  if (!props.library || props.library.docs.length === 0) return null
  return props.library.docs.find((d) => d.id === activeDocId.value) || props.library.docs[0]
})

async function loadReadme(lib: FiguraLibrary | null, docUrl?: string | null) {
  if (!lib) return
  isLoading.value = true
  loadError.value = ''
  readmeContent.value = ''
  isGeneratedFallback.value = false

  try {
    const result = await fetchLibraryReadme(lib, docUrl)
    readmeContent.value = result.content
    isGeneratedFallback.value = result.isGeneratedFallback
  } catch (err) {
    loadError.value = err instanceof Error ? err.message : 'Failed to load README.'
  } finally {
    isLoading.value = false
  }
}

function selectDocTab(doc: LibraryDocTab) {
  if (!props.library || activeDocId.value === doc.id) return
  activeDocId.value = doc.id
  if (modalBodyRef.value) {
    modalBodyRef.value.scrollTop = 0
  }
  loadReadme(props.library, doc.rawUrl)
}

watch(
  () => [props.isOpen, props.library] as const,
  ([open, lib]) => {
    if (open && lib) {
      document.body.style.overflow = 'hidden'
      activeDocId.value = lib.docs[0]?.id || null
      if (modalBodyRef.value) {
        modalBodyRef.value.scrollTop = 0
      }
      loadReadme(lib, lib.docs[0]?.rawUrl)
    } else if (!open) {
      document.body.style.overflow = ''
    }
  },
  { immediate: true }
)

function handleKeyDown(e: KeyboardEvent) {
  if (props.isOpen && e.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown)
  document.body.style.overflow = ''
})

async function handleDownload() {
  if (!props.library || isDownloading.value) return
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
    }, 2000)
  } catch (err) {
    console.error('Failed to download library:', err)
  } finally {
    isDownloading.value = false
    downloadProgress.value = ''
  }
}

async function handleDownloadDep(dep: FiguraLibrary) {
  if (depDownloading.value[dep.id]) return
  depDownloading.value = { ...depDownloading.value, [dep.id]: true }
  depDownloaded.value = { ...depDownloaded.value, [dep.id]: false }

  try {
    await downloadLibrary(dep)
    depDownloaded.value = { ...depDownloaded.value, [dep.id]: true }
    setTimeout(() => {
      depDownloaded.value = { ...depDownloaded.value, [dep.id]: false }
    }, 2000)
  } catch (err) {
    console.error(`Failed to download dependency ${dep.name}:`, err)
  } finally {
    depDownloading.value = { ...depDownloading.value, [dep.id]: false }
  }
}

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
  <Teleport to="body">
    <Transition name="lib-modal-fade">
      <div
        v-if="isOpen && library"
        class="lib-modal-backdrop"
        @click.self="emit('close')"
        role="dialog"
        aria-modal="true"
        :aria-label="`${library.name} library documentation`"
      >
        <div class="lib-modal-shell">
          <div class="lib-main">
            <div class="lib-topbar">
              <div class="topbar-path">
                <Icon icon="material-symbols:description-outline" width="14" class="topbar-icon" />
                <span>{{ activeDoc?.path || library.readmePath || library.primaryLuaPath || 'Overview' }}</span>
              </div>

              <button
                type="button"
                class="modal-close-btn mobile-only-close"
                @click="emit('close')"
                aria-label="Close library documentation"
                title="Close (Esc)"
              >
                <Icon icon="material-symbols:close" width="18" />
              </button>
            </div>

            <div ref="modalBodyRef" class="lib-modal-body">
              <div v-if="isLoading" class="lib-state-box">
                <Icon icon="material-symbols:progress-activity" width="28" class="spin accent" />
                <span>LOADING {{ library.readmePath ? 'README.MD' : 'SOURCE' }}...</span>
              </div>

              <div v-else-if="loadError" class="lib-state-box error">
                <Icon icon="material-symbols:error-outline" width="26" />
                <span>{{ loadError }}</span>
              </div>

              <div v-else class="readme-wrap">
                <MarkdownPage :content="readmeContent" variant="docs" class="lib-markdown" />
              </div>
            </div>
          </div>

          <aside class="lib-sidebar">
            <div class="sidebar-top">
              <div class="sidebar-header-row">
                <div class="sidebar-identity">
                  <img
                    v-if="library.previewImage"
                    :src="library.previewImage"
                    :alt="`${library.name} icon`"
                    class="sidebar-lib-icon"
                  />
                  <div class="sidebar-title-wrap">
                    <div class="sidebar-title-row">
                      <h2 class="sidebar-title">{{ library.name }}</h2>
                    </div>
                    <div class="sidebar-meta-row">
                      <span v-if="library.badge" class="sidebar-badge-pill">{{ library.badge }}</span>
                      <span v-if="library.version" class="sidebar-meta-pill">v{{ library.version }}</span>
                      <span v-if="library.license" class="sidebar-meta-pill">{{ library.license }}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  class="modal-close-btn desktop-only-close"
                  @click="emit('close')"
                  aria-label="Close library documentation"
                  title="Close (Esc)"
                >
                  <Icon icon="material-symbols:close" width="18" />
                </button>
              </div>

              <p v-if="library.description" class="sidebar-desc">
                {{ library.description }}
              </p>

              <div v-if="library.tags.length > 0" class="sidebar-tags">
                <button
                  v-for="tag in library.tags"
                  :key="tag"
                  type="button"
                  class="sidebar-tag"
                  :style="{ backgroundColor: tagColor(tag) }"
                  @click="emit('tag-click', tag); emit('close')"
                >
                  {{ tag }}
                </button>
              </div>
            </div>

            <div class="sidebar-section">
              <div class="sidebar-actions">
                <button
                  v-if="library.files.length > 0"
                  type="button"
                  class="sidebar-btn primary"
                  :class="{ 'is-done': downloadDone }"
                  :disabled="isDownloading"
                  @click="handleDownload"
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
                        ? 'DOWNLOADED'
                        : isDownloading
                          ? `LOADING ${downloadProgress}`
                          : library.files.length === 1
                            ? 'DOWNLOAD .LUA'
                            : 'DOWNLOAD FILES'
                    }}
                  </span>
                </button>

                <a
                  v-else-if="library.templateUrl"
                  :href="library.templateUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="sidebar-btn primary"
                >
                  <Icon icon="material-symbols:rocket-launch-outline" width="15" />
                  <span>USE TEMPLATE</span>
                  <Icon icon="material-symbols:arrow-outward" width="12" class="btn-ext" />
                </a>

                <a
                  :href="library.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="sidebar-btn"
                >
                  <Icon icon="simple-icons:github" width="14" />
                  <span>OPEN ON GITHUB</span>
                  <Icon icon="material-symbols:arrow-outward" width="12" class="btn-ext" />
                </a>
              </div>
            </div>

            <div v-if="library.docs.length > 1" class="sidebar-section">
              <div class="sidebar-section-label">
                <Icon icon="material-symbols:menu-book-outline" width="13" />
                <span>DOCUMENTATION</span>
              </div>
              <nav class="sidebar-docs-nav" aria-label="Documentation pages">
                <button
                  v-for="doc in library.docs"
                  :key="doc.id"
                  type="button"
                  class="sidebar-doc-btn"
                  :class="{ 'is-active': activeDoc?.id === doc.id }"
                  @click="selectDocTab(doc)"
                >
                  <span>{{ doc.label }}</span>
                </button>
              </nav>
            </div>

            <div v-if="resolvedDependencies.length > 0" class="sidebar-section">
              <div class="sidebar-section-label">
                <Icon icon="material-symbols:extension-outline" width="13" />
                <span>DEPENDENCIES</span>
              </div>
              <p class="sidebar-hint">Place in the same folder as this script:</p>
              <div class="sidebar-deps-list">
                <div
                  v-for="dep in resolvedDependencies"
                  :key="dep.id"
                  class="dep-row"
                >
                  <button
                    type="button"
                    class="dep-row-open"
                    @click="emit('select-library', dep)"
                    :title="`View ${dep.name} documentation`"
                  >
                    <span class="dep-row-name">{{ dep.name }}</span>
                  </button>
                  <button
                    v-if="dep.files.length > 0"
                    type="button"
                    class="dep-row-dl"
                    :class="{ 'is-done': depDownloaded[dep.id] }"
                    :disabled="depDownloading[dep.id]"
                    @click="handleDownloadDep(dep)"
                    :title="`Download ${dep.files[0]?.relativePath || dep.name}`"
                  >
                    <Icon
                      :icon="
                        depDownloaded[dep.id]
                          ? 'material-symbols:check-small'
                          : depDownloading[dep.id]
                            ? 'material-symbols:progress-activity'
                            : 'material-symbols:download'
                      "
                      width="14"
                      :class="{ spin: depDownloading[dep.id] }"
                    />
                    <span>{{ depDownloaded[dep.id] ? 'SAVED' : '.LUA' }}</span>
                  </button>
                </div>
              </div>
            </div>

            <div v-if="library.files.length > 0" class="sidebar-section">
              <div class="sidebar-section-label">
                <Icon icon="material-symbols:folder-outline" width="13" />
                <span>FILES ({{ library.files.length }})</span>
              </div>
              <div class="sidebar-files-list">
                <a
                  v-for="file in library.files"
                  :key="file.path"
                  :href="file.githubUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="file-row"
                >
                  <Icon icon="material-symbols:draft-outline" width="13" class="file-icon" />
                  <span class="file-path">{{ file.relativePath }}</span>
                  <Icon icon="material-symbols:arrow-outward" width="11" class="file-ext" />
                </a>
              </div>
            </div>

            <div class="sidebar-footer">
              <Icon icon="simple-icons:lua" width="12" class="footer-lua-icon" />
              <span class="sidebar-repo">{{ library.repo }}</span>
            </div>
          </aside>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lib-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1200;
  background-image: var(--pattern-hatch);
  background-color: rgba(19, 19, 19, 0.774);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}

.lib-modal-shell {
  width: 100%;
  max-width: 78rem;
  height: calc(100vh - 2.5rem);
  max-height: calc(100vh - 2.5rem);
  display: flex;
  flex-direction: row;
  background: rgba(11, 14, 20, 0.98);
  border: 1px solid color-mix(in srgb, var(--text-accent) 28%, transparent);
  border-radius: 3px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.78);
  overflow: hidden;
}

.lib-sidebar {
  width: 18rem;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background: rgba(14, 18, 26, 0.96);
  background-image: var(--pattern-hatch);
  border-left: 1px solid var(--border-subtle);
  overflow-y: auto;
}

.sidebar-top {
  padding: 1rem 1rem 0.9rem;
  border-bottom: 1px solid var(--border-divider);
  background-color: rgba(255, 255, 255, 0.015);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.sidebar-header-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.mobile-only-close {
  display: none;
}

.sidebar-identity {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}

.sidebar-lib-icon {
  width: 2.65rem;
  height: 2.65rem;
  object-fit: contain;
  flex-shrink: 0;
  border: 1px solid var(--border-subtle);
  background: #05070a;
  padding: 0.14rem;
  border-radius: 2px;
}

.sidebar-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
}

.sidebar-title {
  margin: 0;
  padding: 0;
  border: none;
  font-family: var(--font-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text-bright, #e8eef8);
  text-transform: uppercase;
  line-height: 1.15;
  overflow-wrap: anywhere;
}

.sidebar-meta-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.28rem;
}

.sidebar-badge-pill {
  font-family: var(--font-mono);
  font-size: 0.58rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: #05070a;
  background: var(--text-accent);
  padding: 0.09rem 0.36rem;
  line-height: 1.2;
}

.sidebar-meta-pill {
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 700;
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-divider);
  padding: 0.07rem 0.34rem;
  line-height: 1.2;
}

.sidebar-desc {
  margin: 0;
  font-family: var(--font-body);
  font-size: 0.78rem;
  line-height: 1.48;
  color: var(--text-secondary);
}

.sidebar-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.24rem;
}

.sidebar-tag {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  font-weight: 600;
  line-height: 1;
  border-radius: 2px;
  padding: 0.16rem 0.38rem;
  color: #000;
  border: none;
  cursor: pointer;
}

.sidebar-tag:hover {
  animation: none;
  filter: brightness(1.15);
  color: #000;
}

.sidebar-section {
  padding: 0.85rem 1rem;
  border-bottom: 1px solid var(--border-divider);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sidebar-section-label {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.sidebar-section-label :deep(svg) {
  color: var(--text-accent);
}

.sidebar-hint {
  margin: -0.15rem 0 0.1rem;
  font-family: var(--font-body);
  font-size: 0.72rem;
  line-height: 1.35;
  color: var(--text-muted);
}

.sidebar-actions {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.sidebar-btn {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.42rem;
  width: 100%;
  height: 2.2rem;
  padding: 0 0.75rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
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

.sidebar-btn:hover {
  animation: buttonPress 0.2s;
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 8%, rgba(14, 18, 24, 0.92));
  opacity: 1;
}

.sidebar-btn.primary {
  background: color-mix(in srgb, var(--text-accent) 12%, rgba(14, 18, 24, 0.92));
  color: var(--text-accent);
  border-color: color-mix(in srgb, var(--text-accent) 45%, transparent);
}

.sidebar-btn.primary:hover,
.sidebar-btn.primary.is-done {
  animation: buttonPress 0.2s;
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 20%, rgba(14, 18, 24, 0.92));
}

.sidebar-btn:disabled {
  opacity: 0.7;
  cursor: wait;
}

.btn-ext {
  opacity: 0.75;
}

.sidebar-docs-nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.sidebar-doc-btn {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  padding: 0.45rem 0.65rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  text-align: left;
  color: var(--text-secondary);
  background: rgba(14, 18, 24, 0.92);
  border: 1px solid var(--border-divider);
  border-left: 2px solid transparent;
  border-radius: 3px;
  cursor: pointer;
  transition: all 0.12s ease;
}

.sidebar-doc-btn:hover {
  animation: buttonPress 0.2s;
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 8%, rgba(14, 18, 24, 0.92));
}

.sidebar-doc-btn.is-active {
  color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 10%, rgba(14, 18, 24, 0.92));
  border-color: color-mix(in srgb, var(--text-accent) 35%, transparent);
  border-left-color: var(--text-accent);
  font-weight: 800;
}

.sidebar-deps-list {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.dep-row {
  display: flex;
  align-items: stretch;
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  background: rgba(14, 18, 24, 0.92);
  overflow: hidden;
}

.dep-row-open {
  flex: 1 1 auto;
  min-width: 0;
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  height: 1.9rem;
  padding: 0 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-primary);
  background: transparent;
  border: none;
  border-radius: 0;
  cursor: pointer;
  transition: all 0.12s ease;
}

.dep-row-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dep-row-open:hover {
  animation: buttonPress 0.2s;
  background: color-mix(in srgb, var(--text-accent) 8%, transparent);
  color: var(--text-accent);
  border: none;
}

.dep-row-dl {
  flex-shrink: 0;
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 0.25rem;
  height: 1.9rem;
  padding: 0 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  border: none;
  border-left: 1px solid var(--border-subtle);
  border-radius: 0;
  color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 8%, transparent);
  cursor: pointer;
  transition: all 0.12s ease;
}

.dep-row-dl:hover,
.dep-row-dl.is-done {
  animation: buttonPress 0.2s;
  background: color-mix(in srgb, var(--text-accent) 20%, transparent);
  color: var(--text-accent);
  border-left-color: var(--border-focus);
}

.dep-row-dl:disabled {
  opacity: 0.65;
  cursor: wait;
}

.sidebar-files-list {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.file-row {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.34rem 0.5rem;
  border: 1px solid transparent;
  border-radius: 3px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all 0.12s ease;
  min-width: 0;
}

.file-row:hover {
  animation: buttonPress 0.2s;
  background: color-mix(in srgb, var(--text-accent) 8%, transparent);
  color: var(--text-accent);
  border-color: color-mix(in srgb, var(--text-accent) 35%, transparent);
  opacity: 1;
}

.file-icon {
  flex-shrink: 0;
  opacity: 0.7;
}

.file-path {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-ext {
  flex-shrink: 0;
  opacity: 0.5;
}

.sidebar-footer {
  margin-top: auto;
  padding: 0.7rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  color: var(--text-muted);
  border-top: 1px solid var(--border-divider);
}

.footer-lua-icon {
  color: var(--text-accent);
  flex-shrink: 0;
}

.sidebar-repo {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.lib-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.lib-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  height: 2.75rem;
  padding: 0 0.85rem 0 1.4rem;
  border-bottom: 1px solid var(--border-divider);
  background: rgba(11, 14, 20, 0.98);
  flex-shrink: 0;
}

.topbar-path {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-secondary);
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.topbar-icon {
  color: var(--text-muted);
  flex-shrink: 0;
}

.modal-close-btn {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 1.9rem;
  height: 1.9rem;
  padding: 0;
  background: rgba(14, 18, 24, 0.92);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  color: var(--text-secondary);
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.12s ease;
}

.modal-close-btn:hover {
  animation: buttonPress 0.2s;
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: color-mix(in srgb, var(--text-accent) 8%, rgba(14, 18, 24, 0.92));
}

.lib-modal-body {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 1.35rem 1.75rem 2.5rem;
}

.lib-state-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 3.5rem 1rem;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  letter-spacing: 0.06em;
  color: var(--text-secondary);
}

.lib-state-box .accent {
  color: var(--text-accent);
}

.lib-state-box.error {
  color: #f68187;
}

.lib-markdown :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 3px;
  border: 1px solid var(--border-subtle);
}

.spin {
  animation: modal-spin 0.9s linear infinite;
}

@keyframes modal-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.lib-modal-fade-enter-active,
.lib-modal-fade-leave-active {
  transition: opacity 0.16s ease;
}

.lib-modal-fade-enter-from,
.lib-modal-fade-leave-to {
  opacity: 0;
}

/* Flip column order on narrow screens so library info & downloads stay above the README */
@media (max-width: 820px) {
  .lib-modal-backdrop {
    padding: 0.5rem;
  }

  .lib-modal-shell {
    flex-direction: column-reverse;
    height: calc(100vh - 1rem);
    max-height: calc(100vh - 1rem);
    overflow-y: auto;
  }

  .lib-sidebar {
    width: 100%;
    border-left: none;
    border-bottom: 1px solid var(--border-subtle);
    overflow-y: visible;
    flex-shrink: 0;
  }

  .desktop-only-close {
    display: inline-flex;
  }

  .mobile-only-close {
    display: none;
  }

  .sidebar-footer {
    display: none;
  }

  .lib-main {
    overflow: visible;
    flex: 1 0 auto;
  }

  .lib-topbar {
    padding: 0 1rem;
  }

  .lib-modal-body {
    overflow-y: visible;
    padding: 1rem 1rem 2rem;
  }
}
</style>
