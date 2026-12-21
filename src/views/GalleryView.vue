<template>
  <div>
    <ContentPanel :width="68" class="archives-panel">
      <h1 class="sr-only">GN Archives - 3D Animations, Figura Avatars, Games &amp; Projects</h1>
      <section class="archive-controls">
        <div class="controls-top-row">
          <div class="search-input-wrap">
            <Icon icon="material-symbols:search" width="18" class="search-icon" />
            <input
              v-model="searchQuery"
              type="text"
              :placeholder="searchPlaceholder"
              class="gn-input search-input"
            />
            <button
              v-if="searchQuery"
              type="button"
              class="search-clear-btn"
              @click="searchQuery = ''"
              title="Clear search"
              aria-label="Clear search"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="2" y1="2" x2="10" y2="10" />
                <line x1="10" y1="2" x2="2" y2="10" />
              </svg>
            </button>
          </div>

          <div class="tag-dropdown-container" ref="dropdownRef">
            <button
              type="button"
              class="tag-dropdown-btn"
              :class="{ 'is-open': isDropdownOpen, 'has-active': activeTags.length > 0 }"
              @click="isDropdownOpen = !isDropdownOpen"
              title="Filter by tag"
            >
              INSERT TAG
            </button>

            <Transition name="dropdown-fade">
              <div v-if="isDropdownOpen" class="tag-dropdown-menu">
                <div class="dropdown-header">
                  <span class="dropdown-title">AVAILABLE TAGS</span>
                  <span class="dropdown-count">{{ availableTags.length }}</span>
                </div>

                <div v-if="allUniqueTags.length > 5" class="dropdown-search-box">
                  <Icon icon="material-symbols:search" width="14" class="mini-search-icon" />
                  <input
                    v-model="tagFilterInput"
                    type="text"
                    placeholder="Filter tags..."
                    class="dropdown-mini-input"
                    @click.stop
                  />
                </div>

                <div class="dropdown-tags-list">
                  <button
                    v-for="tag in filteredAvailableTags"
                    :key="tag.name"
                    type="button"
                    class="dropdown-tag-item"
                    @click="addTag(tag.name)"
                  >
                    <span class="tag-dot" :style="{ backgroundColor: tag.color }"></span>
                    <span class="dropdown-tag-name">{{ tag.name }}</span>
                    <span class="dropdown-tag-count">{{ tag.count }}</span>
                  </button>

                  <div v-if="filteredAvailableTags.length === 0" class="dropdown-empty">
                    {{ availableTags.length === 0 ? 'All tags currently selected' : 'No matching tags found' }}
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </div>

        <nav class="category-tabs" role="tablist" aria-label="Archive categories">
          <button
            v-for="tab in categoryTabs"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab.id"
            class="category-tab-btn"
            :class="{ 'is-active': activeTab === tab.id }"
            @click="selectTab(tab.id)"
          >
            <Icon :icon="tab.icon" width="16" class="tab-icon" />
            <span class="tab-label">{{ tab.label }}</span>
            <span class="tab-count">{{ tab.count }}</span>
          </button>
        </nav>

        <div v-if="activeTags.length > 0 || searchQuery" class="active-filters-row">
          <div class="filters-indicator">
            <span class="filters-indicator-label">ACTIVE:</span>
          </div>

          <div class="active-chips-wrap">
            <div v-if="searchQuery" class="active-chip search-chip">
              <Icon icon="material-symbols:search" width="13" />
              <span class="chip-text">"{{ searchQuery }}"</span>
              <button
                type="button"
                class="chip-remove-btn"
                @click="searchQuery = ''"
                title="Remove search filter"
                aria-label="Remove search filter"
              >
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                  <line x1="2" y1="2" x2="10" y2="10" />
                  <line x1="10" y1="2" x2="2" y2="10" />
                </svg>
              </button>
            </div>

            <div
              v-for="tag in activeTags"
              :key="tag"
              class="active-chip"
            >
              <span class="tag-dot" :style="{ backgroundColor: getTagColor(tag) }"></span>
              <span class="chip-text">{{ tag }}</span>
              <button
                type="button"
                class="chip-remove-btn"
                @click="removeTag(tag)"
                :title="`Remove ${tag} tag filter`"
                aria-label="Remove tag filter"
              >
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                  <line x1="2" y1="2" x2="10" y2="10" />
                  <line x1="10" y1="2" x2="2" y2="10" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              class="share-filters-btn"
              :class="{ 'is-copied': copiedLink }"
              @click="copyShareLink"
              title="Copy shareable link with current filters to clipboard"
            >
              <Icon :icon="copiedLink ? 'material-symbols:check-small' : 'material-symbols:share'" width="13" />
              <span>{{ copiedLink ? 'COPIED!' : 'SHARE' }}</span>
            </button>

            <button
              type="button"
              class="clear-all-filters-btn"
              @click="clearAllFilters"
              title="Clear all active filters"
            >
              <span>CLEAR ALL</span>
            </button>
          </div>

          <div class="filter-results-counter">
            {{ totalFilteredCount }} / {{ totalItemsCount }} ENTRIES
          </div>
        </div>
      </section>

      <Transition name="tab-fade" mode="out-in" @enter="onTabEnter">
        <div :key="activeTab" class="tab-content-wrap">
          <!-- LIBRARIES TAB -->
          <template v-if="activeTab === 'libraries'">
        <div class="category libraries-section">
          <div class="gn-section-head">
            <div class="gn-head-left">
              <span class="gn-head-num">01</span>
              <h2 class="gn-head-title">FIGURA LUA LIBRARIES</h2>
            </div>
            <div class="libraries-head-right">
              <a
                :href="FIGURA_LIBS_REPO_URL"
                target="_blank"
                rel="noopener noreferrer"
                class="repo-pill-link"
              >
                <Icon icon="simple-icons:github" width="14" />
                <span>{{ FIGURA_LIBS_REPO_LABEL }}</span>
                <Icon icon="material-symbols:arrow-outward" width="12" />
              </a>
              <span class="gn-head-badge">
                <template v-if="searchQuery || activeTags.length > 0">
                  {{ filteredLibraries.length }} / {{ libraries.length }} LIBS
                </template>
                <template v-else>
                  {{ libraries.length }} LIBS
                </template>
              </span>
            </div>
          </div>

          <p class="category-desc">
            My open-source Figura Lua libraries
          </p>

          <section v-if="isLoadingLibraries" class="gn-section-box empty-state-box">
            <div class="empty-state-content">
              <Icon icon="material-symbols:progress-activity" width="38" class="empty-icon spin" />
              <h3 class="empty-title">SYNCING LIBRARIES FROM GITHUB...</h3>
            </div>
          </section>

          <section v-else-if="filteredLibraries.length === 0" class="gn-section-box empty-state-box">
            <div class="empty-state-content">
              <Icon icon="material-symbols:search-off" width="44" class="empty-icon" />
              <h3 class="empty-title">NO MATCHING LIBRARIES</h3>
              <button type="button" class="gn-btn empty-reset-btn" @click="clearAllFilters">
                <span class="gn-btn-pattern"></span>
                <span class="gn-btn-label">RESET FILTERS</span>
              </button>
            </div>
          </section>

          <div v-else class="libraries-grid">
            <LibraryCard
              v-for="lib in filteredLibraries"
              :key="lib.name"
              :library="lib"
              @open="openLibrary(lib)"
              @tag-click="addTag"
            />
          </div>
        </div>
      </template>

      <!-- GAMES & TOOLS TABS (Widescreen Showcase Layout) -->
      <template v-else-if="activeTab === 'games' || activeTab === 'tools'">
        <section v-if="filteredCategories.length === 0" class="gn-section-box empty-state-box">
          <div class="empty-state-content">
            <Icon icon="material-symbols:search-off" width="44" class="empty-icon" />
            <h3 class="empty-title">NO MATCHING {{ activeTab === 'games' ? 'GAMES' : 'TOOLS' }}</h3>
            <button type="button" class="gn-btn empty-reset-btn" @click="clearAllFilters">
              <span class="gn-btn-pattern"></span>
              <span class="gn-btn-label">RESET FILTERS</span>
            </button>
          </div>
        </section>

        <div
          class="category"
          v-for="(category, index) in filteredCategories"
          :key="category.id"
          :id="category.id"
        >
          <div class="gn-section-head">
            <div class="gn-head-left">
              <span class="gn-head-num">0{{ index + 1 }}</span>
              <h2 class="gn-head-title">{{ category.name }}</h2>
            </div>
            <span class="gn-head-badge">
              <template v-if="searchQuery || activeTags.length > 0">
                {{ category.items.length }} / {{ category.totalCount }} ENTRIES
              </template>
              <template v-else>
                {{ category.items.length }} ENTRIES
              </template>
            </span>
          </div>
          <p class="category-desc">{{ category.description }}</p>
          <div class="showcase-grid" :class="`variant-${activeTab}`">
            <ShowcaseCard
              v-for="(item, itemIdx) in category.items"
              :key="item.name || (item.images && item.images[0]) || itemIdx"
              :item="item"
              :variant="activeTab === 'games' ? 'game' : 'tool'"
              @open="openPreview(item)"
              @tag-click="addTag"
            />
          </div>
        </div>
      </template>

      <!-- AVATAR TAB (Classic Dense Thumbnail Grid) -->
      <template v-else>
        <section v-if="filteredCategories.length === 0" class="gn-section-box empty-state-box">
          <div class="empty-state-content">
            <Icon icon="material-symbols:search-off" width="44" class="empty-icon" />
            <h3 class="empty-title">NO MATCHING ARCHIVES</h3>
            <button type="button" class="gn-btn empty-reset-btn" @click="clearAllFilters">
              <span class="gn-btn-pattern"></span>
              <span class="gn-btn-label">RESET FILTERS</span>
            </button>
          </div>
        </section>

        <div
          class="category"
          v-for="(category, index) in filteredCategories"
          :key="category.id"
          :id="category.id"
        >
          <div class="gn-section-head">
            <div class="gn-head-left">
              <span class="gn-head-num">0{{ index + 1 }}</span>
              <h2 class="gn-head-title">{{ category.name }}</h2>
            </div>
            <span class="gn-head-badge">
              <template v-if="searchQuery || activeTags.length > 0">
                {{ category.items.length }} / {{ category.totalCount }} ENTRIES
              </template>
              <template v-else>
                {{ category.items.length }} ENTRIES
              </template>
            </span>
          </div>
          <p class="category-desc">{{ category.description }}</p>
          <div class="thumbnails" :class="`cols-${category.columns}`">
            <ThumbnailButton
              v-for="(item, itemIdx) in category.items"
              :key="item.name || (item.images && item.images[0]) || itemIdx"
              :title="item.name"
              :images="item.images"
              :tags="item.tags"
              :links="item.links"
              :description="item.description"
              @tag-click="addTag"
              @click="openPreview(item)"
            />
          </div>
        </div>
      </template>
        </div>
      </Transition>
    </ContentPanel>

    <ArchivePreviewModal
      :is-open="isModalOpen"
      :item="selectedItem"
      @close="closePreview"
      @tag-click="addTag"
      @update-description="handleUpdateDescription"
    />

    <LibraryReadmeModal
      :is-open="isLibraryModalOpen"
      :library="selectedLibrary"
      :all-libraries="libraries"
      @close="closeLibrary"
      @tag-click="addTag"
      @select-library="openLibrary"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import ContentPanel from '@/components/ContentPanel.vue';
import ThumbnailButton from '@/components/buttons/ThumbnailButton.vue';
import ShowcaseCard from '@/components/ShowcaseCard.vue';
import LibraryCard from '@/components/LibraryCard.vue';
import ArchivePreviewModal from '@/components/ArchivePreviewModal.vue';
import LibraryReadmeModal from '@/components/LibraryReadmeModal.vue';
import { Icon } from '@iconify/vue';

import { archiveCategories, type ArchiveItem } from '@/data/archives';
import {
  fetchFiguraLibraries,
  FIGURA_LIBS_REPO_LABEL,
  FIGURA_LIBS_REPO_URL,
  type FiguraLibrary,
} from '@/services/figuraLibraries';
import { updateSeoMeta } from '@/utils/seo';
import { triggerPageEnter } from '@/utils/pageEnterAnimation';

type ArchiveTab = 'avatars' | 'libraries' | 'games' | 'tools' | 'wallpapers';
const VALID_TABS: ArchiveTab[] = ['avatars', 'libraries', 'games', 'tools', 'wallpapers'];

const categories = archiveCategories;

const route = useRoute();
const router = useRouter();

const activeTab = ref<ArchiveTab>('avatars');

// Archive item modal state
const selectedItem = ref<ArchiveItem | null>(null);
const isModalOpen = ref(false);

// Libraries state (lua-gods/figura-libraries)
const libraries = ref<FiguraLibrary[]>([]);
const isLoadingLibraries = ref(true);
const selectedLibrary = ref<FiguraLibrary | null>(null);
const isLibraryModalOpen = ref(false);

const avatarsCount = computed(() =>
  categories
    .filter((c) => c.group === 'avatars')
    .reduce((sum, c) => sum + c.items.length, 0)
);
const gamesCount = computed(() =>
  categories
    .filter((c) => c.group === 'games')
    .reduce((sum, c) => sum + c.items.length, 0)
);
const toolsCount = computed(() =>
  categories
    .filter((c) => c.group === 'tools')
    .reduce((sum, c) => sum + c.items.length, 0)
);
const wallpapersCount = computed(() =>
  categories
    .filter((c) => c.group === 'wallpapers')
    .reduce((sum, c) => sum + c.items.length, 0)
);

const categoryTabs = computed(() => [
  {
    id: 'avatars' as ArchiveTab,
    label: 'Avatar',
    icon: 'material-symbols:face-retouching-natural',
    count: avatarsCount.value,
  },
  {
    id: 'libraries' as ArchiveTab,
    label: 'Libraries',
    icon: 'simple-icons:lua',
    count: libraries.value.length,
  },
  {
    id: 'games' as ArchiveTab,
    label: 'Games',
    icon: 'material-symbols:sports-esports',
    count: gamesCount.value,
  },
  {
    id: 'tools' as ArchiveTab,
    label: 'Tools',
    icon: 'material-symbols:build',
    count: toolsCount.value,
  },
  {
    id: 'wallpapers' as ArchiveTab,
    label: 'Wallpapers',
    icon: 'material-symbols:image',
    count: wallpapersCount.value,
  },
]);

const searchPlaceholder = computed(() => {
  switch (activeTab.value) {
    case 'libraries':
      return 'Search Figura Lua libraries by name, file, or tag...';
    case 'games':
      return 'Search games by name, description, or tag...';
    case 'tools':
      return 'Search web projects & tools...';
    default:
      return 'Search avatars & 3D animations by name, desc, tags...';
  }
});

function selectTab(tab: ArchiveTab) {
  if (activeTab.value === tab) return;
  activeTab.value = tab;
  activeTags.value = [];
  tagFilterInput.value = '';
  isDropdownOpen.value = false;
  syncFiltersToUrl(true);
}

function onTabEnter(el: Element) {
  triggerPageEnter(el);
}

function handleUpdateDescription(payload: { item: ArchiveItem; description: string[] }) {
  payload.item.description = payload.description;
}

function openPreview(item: ArchiveItem) {
  selectedItem.value = item;
  isModalOpen.value = true;
  syncFiltersToUrl(true);
}

function closePreview() {
  isModalOpen.value = false;
  selectedItem.value = null;
  syncFiltersToUrl(true);
}

function openLibrary(lib: FiguraLibrary) {
  selectedLibrary.value = lib;
  isLibraryModalOpen.value = true;
  syncFiltersToUrl(true);
}

function closeLibrary() {
  isLibraryModalOpen.value = false;
  selectedLibrary.value = null;
  syncFiltersToUrl(true);
}

const searchQuery = ref('');
const activeTags = ref<string[]>([]);
const isDropdownOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);
const tagFilterInput = ref('');
const copiedLink = ref(false);

function normalizeTabParam(raw: unknown): ArchiveTab | null {
  if (typeof raw !== 'string') return null;
  const lower = raw.trim().toLowerCase();
  if (lower === 'avatar') return 'avatars';
  if (lower === 'library' || lower === 'lib' || lower === 'libs') return 'libraries';
  if (lower === 'game') return 'games';
  if (lower === 'tool') return 'tools';
  return VALID_TABS.includes(lower as ArchiveTab) ? (lower as ArchiveTab) : null;
}

function parseFromRoute() {
  const tabFromUrl = normalizeTabParam(route.query.tab);
  if (tabFromUrl && activeTab.value !== tabFromUrl) {
    activeTab.value = tabFromUrl;
  }

  const qParam = (route.query.q ?? route.query.search ?? '') as string;
  const qStr = typeof qParam === 'string' ? qParam.trim() : '';
  if (searchQuery.value !== qStr) {
    searchQuery.value = qStr;
  }

  let tagsFromUrl: string[] = [];
  const tagsParam = route.query.tags ?? route.query.tag;
  if (tagsParam) {
    if (Array.isArray(tagsParam)) {
      tagsFromUrl = tagsParam.flatMap(t => (typeof t === 'string' ? t.split(',') : []));
    } else if (typeof tagsParam === 'string') {
      tagsFromUrl = tagsParam.split(',');
    }
  }
  const cleanTags = tagsFromUrl.map(t => t.trim()).filter(Boolean);
  if (activeTags.value.join(',') !== cleanTags.join(',')) {
    activeTags.value = cleanTags;
  }

  const itemParam = (route.query.item || '') as string;
  if (itemParam) {
    const targetName = itemParam.toLowerCase();
    const targetTab = tabFromUrl || activeTab.value;
    const orderedCategories = [
      ...categories.filter((c) => c.group === targetTab),
      ...categories.filter((c) => c.group !== targetTab),
    ];
    for (const cat of orderedCategories) {
      const match = cat.items.find(i => (i.name || '').toLowerCase() === targetName);
      if (match) {
        if (!tabFromUrl && cat.group !== 'hidden') {
          activeTab.value = cat.group;
        }
        selectedItem.value = match;
        isModalOpen.value = true;
        break;
      }
    }
  } else if (!itemParam && isModalOpen.value && selectedItem.value) {
    isModalOpen.value = false;
    selectedItem.value = null;
  }

  const libParam = (route.query.lib || '') as string;
  if (libParam) {
    if (!tabFromUrl) {
      activeTab.value = 'libraries';
    }
    const libMatch = libraries.value.find(
      (l) =>
        l.id.toLowerCase() === libParam.toLowerCase() ||
        l.name.toLowerCase() === libParam.toLowerCase()
    );
    if (libMatch) {
      selectedLibrary.value = libMatch;
      isLibraryModalOpen.value = true;
    }
  } else if (!libParam && isLibraryModalOpen.value && selectedLibrary.value) {
    isLibraryModalOpen.value = false;
    selectedLibrary.value = null;
  }
}

// Initialize filters from URL on component load
parseFromRoute();

let updateTimeout: ReturnType<typeof setTimeout> | null = null;
function syncFiltersToUrl(immediate = false) {
  if (updateTimeout) {
    clearTimeout(updateTimeout);
    updateTimeout = null;
  }

  const performUpdate = () => {
    const newQuery: Record<string, string> = {};
    for (const [key, val] of Object.entries(route.query)) {
      if (typeof val === 'string') {
        newQuery[key] = val;
      }
    }
    const trimmed = searchQuery.value.trim();

    if (activeTab.value !== 'avatars') {
      newQuery.tab = activeTab.value;
    } else {
      delete newQuery.tab;
    }

    if (trimmed) {
      newQuery.q = trimmed;
      delete newQuery.search;
    } else {
      delete newQuery.q;
      delete newQuery.search;
    }

    if (activeTags.value.length > 0) {
      newQuery.tags = activeTags.value.join(',');
      delete newQuery.tag;
    } else {
      delete newQuery.tags;
      delete newQuery.tag;
    }

    if (selectedItem.value && selectedItem.value.name) {
      newQuery.item = selectedItem.value.name;
    } else {
      delete newQuery.item;
    }

    if (selectedLibrary.value && selectedLibrary.value.id) {
      newQuery.lib = selectedLibrary.value.id;
    } else {
      delete newQuery.lib;
    }

    const currentTab = (route.query.tab ?? '') as string;
    const currentQ = (route.query.q ?? route.query.search ?? '') as string;
    const currentTags = (route.query.tags ?? route.query.tag ?? '') as string;
    const currentItem = (route.query.item ?? '') as string;
    const currentLib = (route.query.lib ?? '') as string;

    const nextTab = newQuery.tab ?? '';
    const nextQ = newQuery.q ?? '';
    const nextTags = newQuery.tags ?? '';
    const nextItem = newQuery.item ?? '';
    const nextLib = newQuery.lib ?? '';

    if (
      currentTab !== nextTab ||
      currentQ !== nextQ ||
      currentTags !== nextTags ||
      currentItem !== nextItem ||
      currentLib !== nextLib
    ) {
      router.replace({
        path: route.path,
        query: newQuery,
        hash: nextLib ? (window.location.hash || route.hash) : '',
      });
    }
  };

  if (immediate) {
    performUpdate();
  } else {
    updateTimeout = setTimeout(performUpdate, 150);
  }
}

watch(searchQuery, () => {
  syncFiltersToUrl(false);
});

watch(activeTags, () => {
  syncFiltersToUrl(true);
}, { deep: true });

// React to browser back/forward buttons
watch(() => route.query, () => {
  parseFromRoute();
});

watch(
  [activeTab, isModalOpen, selectedItem, isLibraryModalOpen, selectedLibrary],
  ([tab, open, item, libOpen, lib]) => {
    if (route.name !== 'archives') return;
    const defaultArchivesDesc =
      typeof route.meta.description === 'string'
        ? route.meta.description
        : 'Browse GNanimates’ portfolio archive of 3D character animations, Figura avatars, Lua libraries, Godot games, and web tools.';

    if (open && item?.name) {
      const descText =
        item.description && item.description.length > 0
          ? item.description.join(' ').slice(0, 160)
          : item.tags && item.tags.length > 0
            ? `${item.name} - ${item.tags.join(', ')} by GNanimates.`
            : `${item.name} in GNanimates’ portfolio archives.`;

      updateSeoMeta({
        title: item.name,
        description: descText,
        path: `/archives?item=${encodeURIComponent(item.name)}`,
        image: item.images && item.images.length > 0 ? item.images[0] : undefined,
        imageAlt: `${item.name} preview`,
      });
      return;
    }

    if (libOpen && lib?.name) {
      updateSeoMeta({
        title: `${lib.name} - Figura Library`,
        description: lib.description || `${lib.name} Lua library for Figura by GNanimates. Read documentation and download directly.`,
        path: `/archives?tab=libraries&lib=${encodeURIComponent(lib.id)}`,
        image: lib.previewImage || undefined,
        imageAlt: `${lib.name} preview`,
      });
      return;
    }

    const tabTitles: Record<ArchiveTab, string> = {
      avatars: 'Archives',
      libraries: 'Figura Libraries',
      games: 'Games',
      tools: 'Web Tools',
      wallpapers: 'Wallpapers',
    };

    updateSeoMeta({
      title: tabTitles[tab],
      description: defaultArchivesDesc,
      path: tab === 'avatars' ? '/archives' : `/archives?tab=${tab}`,
    });
  },
  { immediate: true }
);

async function copyShareLink() {
  try {
    syncFiltersToUrl(true);
    await navigator.clipboard.writeText(window.location.href);
    copiedLink.value = true;
    setTimeout(() => {
      copiedLink.value = false;
    }, 1800);
  } catch (err) {
    console.error('Failed to copy share link:', err);
  }
}

function getTagColor(tag: string) {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) {
    hash = (hash * 31 + tag.charCodeAt(i)) | 0;
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 40%, 60%)`;
}

function handleClickOutside(event: MouseEvent) {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    isDropdownOpen.value = false;
  }
}

onMounted(async () => {
  window.addEventListener('click', handleClickOutside);
  try {
    const result = await fetchFiguraLibraries();
    libraries.value = result.libraries;
    parseFromRoute();
  } finally {
    isLoadingLibraries.value = false;
  }
});

onBeforeUnmount(() => {
  if (updateTimeout) clearTimeout(updateTimeout);
  window.removeEventListener('click', handleClickOutside);
});

function addTag(tag: string) {
  const trimmed = tag.trim();
  if (!trimmed) return;
  if (!activeTags.value.some(t => t.toLowerCase() === trimmed.toLowerCase())) {
    activeTags.value.push(trimmed);
  }
  isDropdownOpen.value = false;
  tagFilterInput.value = '';
  syncFiltersToUrl(true);
}

function removeTag(tag: string) {
  activeTags.value = activeTags.value.filter(t => t.toLowerCase() !== tag.toLowerCase());
  syncFiltersToUrl(true);
}

function clearAllFilters() {
  activeTags.value = [];
  searchQuery.value = '';
  tagFilterInput.value = '';
  syncFiltersToUrl(true);
}

const activeTabCategories = computed(() => {
  if (activeTab.value === 'libraries') return [];
  return categories.filter((c) => c.group === activeTab.value);
});

const allUniqueTags = computed(() => {
  const map = new Map<string, { name: string; count: number }>();

  if (activeTab.value === 'libraries') {
    for (const lib of libraries.value) {
      for (const t of lib.tags) {
        const key = t.toLowerCase();
        if (!map.has(key)) {
          map.set(key, { name: t, count: 1 });
        } else {
          map.get(key)!.count++;
        }
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }

  for (const cat of activeTabCategories.value) {
    for (const item of cat.items) {
      if (item.tags && Array.isArray(item.tags)) {
        for (const t of item.tags) {
          const trimmed = t.trim();
          if (!trimmed) continue;
          const key = trimmed.toLowerCase();
          if (!map.has(key)) {
            const canonical = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
            map.set(key, { name: canonical, count: 1 });
          } else {
            map.get(key)!.count++;
          }
        }
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
});

const availableTags = computed(() => {
  const activeSet = new Set(activeTags.value.map(t => t.toLowerCase()));
  return allUniqueTags.value
    .filter(t => !activeSet.has(t.name.toLowerCase()))
    .map(t => ({
      name: t.name,
      count: t.count,
      color: getTagColor(t.name),
    }));
});

const filteredAvailableTags = computed(() => {
  const q = tagFilterInput.value.trim().toLowerCase();
  if (!q) return availableTags.value;
  return availableTags.value.filter(t => t.name.toLowerCase().includes(q));
});

const filteredLibraries = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  const filterTags = activeTags.value.map(t => t.toLowerCase());

  return libraries.value.filter((lib) => {
    if (filterTags.length > 0) {
      const libTagsLower = lib.tags.map(t => t.toLowerCase());
      if (!filterTags.every(ft => libTagsLower.includes(ft))) return false;
    }

    if (query) {
      const nameMatch = lib.name.toLowerCase().includes(query);
      const descMatch = lib.description.toLowerCase().includes(query);
      const tagMatch = lib.tags.some(t => t.toLowerCase().includes(query));
      const fileMatch = lib.files.some(f => f.relativePath.toLowerCase().includes(query));
      if (!nameMatch && !descMatch && !tagMatch && !fileMatch) return false;
    }

    return true;
  });
});

const totalItemsCount = computed(() => {
  if (activeTab.value === 'libraries') return libraries.value.length;
  return activeTabCategories.value.reduce((sum, cat) => sum + cat.items.length, 0);
});

const filteredCategories = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  const filterTags = activeTags.value.map(t => t.toLowerCase());

  return activeTabCategories.value.map(category => {
    const matchingItems = category.items.filter(item => {
      // Tag filter: item must include all selected tags
      if (filterTags.length > 0) {
        if (!item.tags || item.tags.length === 0) return false;
        const itemTagsLower = item.tags.map(t => t.toLowerCase());
        const hasAllTags = filterTags.every(ft => itemTagsLower.includes(ft));
        if (!hasAllTags) return false;
      }

      // Search query filter: check name, description, tags, and category name
      if (query) {
        const nameMatch = (item.name || '').toLowerCase().includes(query);
        const descText = Array.isArray(item.description) ? item.description.join(' ') : (item.description || '');
        const descMatch = descText.toLowerCase().includes(query);
        const tagMatch = (item.tags || []).some(t => t.toLowerCase().includes(query));
        const catMatch = category.name.toLowerCase().includes(query);
        if (!nameMatch && !descMatch && !tagMatch && !catMatch) return false;
      }

      return true;
    });

    return {
      ...category,
      items: matchingItems,
      totalCount: category.items.length,
    };
  }).filter(cat => cat.items.length > 0 || (!query && filterTags.length === 0));
});

const totalFilteredCount = computed(() => {
  if (activeTab.value === 'libraries') return filteredLibraries.value.length;
  return filteredCategories.value.reduce((sum, cat) => sum + cat.items.length, 0);
});
</script>

<style scoped>
.archives-panel {
  padding-bottom: 4rem;
}

/* Archive Controls: Search & Tag Filter */
.archive-controls {
  margin-top: 1.5rem;
  margin-bottom: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.controls-top-row {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  position: relative;
}

/* Search Input */
.search-input-wrap {
  position: relative;
  flex: 1 1 auto;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 0.85rem;
  color: var(--text-muted);
  pointer-events: none;
  z-index: 1;
}

.search-input {
  padding-left: 2.35rem !important;
  padding-right: 2.2rem !important;
  height: 2.5rem;
  background: rgba(14, 18, 24, 0.92) !important;
  border: 1px solid var(--border-subtle) !important;
}

.search-input::placeholder {
  color: #728096;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  letter-spacing: 0.02em;
}

.search-input:focus {
  border-color: var(--border-focus) !important;
  box-shadow: 0 0 12px rgba(153, 230, 95, 0.28) !important;
}

.search-clear-btn {
  position: absolute;
  right: 0.65rem;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  padding: 0;
  background: none;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  border-radius: 2px;
  transition: color 0.12s ease;
}

.search-clear-btn:hover {
  color: var(--text-accent);
}

/* Tag Insert Dropdown */
.tag-dropdown-container {
  position: relative;
  flex-shrink: 0;
}

.tag-dropdown-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 2.5rem;
  padding: 0 0.95rem;
  background: rgba(14, 18, 24, 0.92);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text-primary);
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.12s ease;
  justify-content: center;
}

.tag-dropdown-btn:hover,
.tag-dropdown-btn.is-open {
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: rgba(153, 230, 95, 0.08);
}

.tag-dropdown-btn.has-active {
  border-color: var(--border-active);
}

.dropdown-active-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.1rem;
  height: 1.1rem;
  padding: 0 0.25rem;
  border-radius: 2px;
  background: var(--text-accent);
  color: #000;
  font-size: 0.68rem;
  font-weight: 800;
}

.dropdown-chevron {
  transition: transform 0.15s ease;
}

.dropdown-chevron.rotated {
  transform: rotate(180deg);
}

/* Dropdown Menu */
.tag-dropdown-menu {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  width: 17.5rem;
  background: #0e1218;
  border: 1px solid var(--border-focus);
  border-radius: 4px;
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.85);
  z-index: 100;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.dropdown-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.6rem 0.85rem;
  background: rgba(10, 13, 18, 0.95);
  border-bottom: 1px solid var(--border-divider);
}

.dropdown-title {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-accent);
  letter-spacing: 0.05em;
}

.dropdown-count {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--text-muted);
}

.dropdown-search-box {
  position: relative;
  padding: 0.45rem 0.65rem;
  border-bottom: 1px solid var(--border-divider);
  display: flex;
  align-items: center;
}

.mini-search-icon {
  position: absolute;
  left: 1.1rem;
  color: var(--text-muted);
  pointer-events: none;
}

.dropdown-mini-input {
  width: 100%;
  box-sizing: border-box;
  padding: 0.35rem 0.6rem 0.35rem 1.8rem;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--text-primary);
  outline: none;
}

.dropdown-mini-input:focus {
  border-color: var(--text-accent);
}

.dropdown-tags-list {
  max-height: 16rem;
  overflow-y: auto;
  padding: 0.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.dropdown-tag-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.6rem;
  background: none;
  border: 1px solid transparent;
  border-radius: 2px;
  color: var(--text-primary);
  cursor: pointer;
  text-align: left;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  transition: all 0.1s ease;
}

.dropdown-tag-item:hover {
  background: rgba(153, 230, 95, 0.1);
  border-color: rgba(153, 230, 95, 0.3);
  color: var(--text-accent);
}

.tag-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
}

.dropdown-tag-name {
  flex: 1 1 auto;
}

.dropdown-tag-count {
  font-size: 0.68rem;
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.05);
  padding: 0.1rem 0.35rem;
  border-radius: 2px;
}

.dropdown-empty {
  padding: 1.25rem 0.75rem;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--text-muted);
}

/* Active Filters Row */
.active-filters-row {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
  padding: 0.5rem 0.75rem;
  background: rgba(10, 13, 18, 0.65);
  border: 1px dashed var(--border-subtle);
  border-radius: 3px;
}

.filters-indicator-label {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-accent);
  letter-spacing: 0.06em;
}

.active-chips-wrap {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-wrap: wrap;
  flex: 1 1 auto;
}

.active-chip {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.4rem;
  padding: 0.2rem 0.5rem 0.2rem 0.55rem;
  background: var(--bg-btn);
  border: 1px solid rgba(153, 230, 95, 0.4);
  border-radius: 2px;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-bright);
}

.search-chip {
  border-color: rgba(14, 241, 255, 0.4);
  color: var(--light-blue);
}

.chip-text {
  letter-spacing: 0.02em;
}

.chip-remove-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1rem;
  height: 1rem;
  padding: 0;
  margin-left: 0.1rem;
  background: none;
  border: none;
  border-radius: 2px;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.12s ease;
}

.chip-remove-btn:hover {
  background: rgba(245, 85, 93, 0.25);
  color: var(--light-red);
}

.share-filters-btn {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.3rem;
  padding: 0.2rem 0.55rem;
  background: none;
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  color: var(--text-muted);
  cursor: pointer;
  letter-spacing: 0.05em;
  transition: all 0.12s ease;
}

.share-filters-btn:hover,
.share-filters-btn.is-copied {
  border-color: var(--text-accent);
  color: var(--text-accent);
  background: rgba(144, 255, 128, 0.08);
}

.clear-all-filters-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.55rem;
  background: none;
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 700;
  color: var(--text-muted);
  cursor: pointer;
  letter-spacing: 0.05em;
  transition: all 0.12s ease;
}

.clear-all-filters-btn:hover {
  border-color: var(--light-red);
  color: var(--light-red);
  background: rgba(245, 85, 93, 0.08);
}

.filter-results-counter {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-secondary);
  letter-spacing: 0.04em;
  margin-left: auto;
  white-space: nowrap;
}

/* Empty State Box */
.empty-state-box {
  margin-top: 2.5rem;
  padding: 3rem 1.5rem !important;
  text-align: center;
}

.empty-state-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.empty-icon {
  color: var(--text-muted);
  opacity: 0.6;
}

.empty-title {
  margin: 0;
  font-family: var(--font-title);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.01em;
}

.empty-desc {
  margin: 0;
  max-width: 28rem;
  font-size: 0.88rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.empty-reset-btn {
  margin-top: 0.5rem;
  padding: 0.55rem 1.25rem;
  font-size: 0.8rem;
}

/* Dropdown Animation */
.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.category {
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-top: 1.35rem;
}

.category-desc {
  margin: -0.4rem 0 0.85rem 0;
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.thumbnails {
  display: grid;
  gap: 1.15rem;
  width: 100%;
}

.thumbnails.cols-1 {
  grid-template-columns: minmax(0, 1fr);
}

.thumbnails.cols-2 {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.thumbnails.cols-3 {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.thumbnails.cols-4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

@media (max-width: 1100px) {
  .thumbnails.cols-4 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 860px) {
  .thumbnails.cols-3,
  .thumbnails.cols-4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  
  .filter-results-counter {
    margin-left: 0;
    width: 100%;
    padding-top: 0.25rem;
    border-top: 1px solid var(--border-divider);
  }
}

@media (max-width: 560px) {
  .thumbnails.cols-2,
  .thumbnails.cols-3,
  .thumbnails.cols-4 {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* Modrinth-inspired GNUI Category Tabs */
.category-tabs {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.35rem;
  padding: 0.25rem;
  background: rgba(10, 13, 18, 0.85);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
}

.category-tab-btn {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  height: 2.15rem;
  padding: 0 0.7rem;
  font-family: var(--font-title);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: 2px;
  cursor: pointer;
  transition: color 0.14s ease, background-color 0.14s ease, border-color 0.14s ease;
}

.category-tab-btn:hover {
  animation: none;
  color: var(--text-bright, #e8eef8);
  background: rgba(255, 255, 255, 0.06);
  border-color: var(--border-subtle);
}

.category-tab-btn.is-active {
  color: #05070a;
  background: var(--text-accent);
  border-color: var(--text-accent);
  box-shadow: 0 0 12px rgba(153, 230, 95, 0.22);
}

.category-tab-btn.is-active:hover {
  color: #05070a;
  background: var(--text-accent);
  border-color: var(--text-accent);
}

.tab-icon {
  flex-shrink: 0;
}

.tab-count {
  font-family: var(--font-mono);
  font-size: 0.64rem;
  font-weight: 700;
  line-height: 1;
  padding: 0.16rem 0.36rem;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.08);
  color: var(--text-muted);
}

.category-tab-btn.is-active .tab-count {
  background: rgba(5, 7, 10, 0.2);
  color: #05070a;
}

/* Libraries Layout */
.libraries-head-right {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
  flex-wrap: nowrap;
}

.repo-pill-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 1.7rem;
  padding: 0 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--text-secondary);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--border-subtle);
  border-radius: 2px;
  text-decoration: none;
  transition: all 0.14s ease;
}

.repo-pill-link:hover {
  color: var(--text-accent);
  border-color: rgba(153, 230, 95, 0.45);
  background: rgba(153, 230, 95, 0.08);
  opacity: 1;
}

.libraries-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

/* Games & Tools Widescreen Showcase Grid */
.showcase-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.showcase-grid.variant-games {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.spin {
  animation: gallery-spin 0.9s linear infinite;
}

@keyframes gallery-spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 960px) {
  .libraries-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .showcase-grid,
  .showcase-grid.variant-games {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .category-tabs {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .showcase-grid,
  .showcase-grid.variant-games {
    grid-template-columns: minmax(0, 1fr);
  }
}

.tab-fade-enter-active,
.tab-fade-leave-active {
  transition: opacity 0.1s ease;
}

.tab-fade-enter-from,
.tab-fade-leave-to {
  opacity: 0;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
