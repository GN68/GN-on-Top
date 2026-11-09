<script setup lang="ts">
import { shallowRef, ref } from 'vue'
import ContentPanel from '@/components/ContentPanel.vue'
import ButtonSecondary from '@/components/buttons/ButtonSecondary.vue'
import { Icon } from '@iconify/vue'

import BackgroundAgent from '@/components/backgrounds/BackgroundAgent.vue'
import BackgroundHalftone from '@/components/backgrounds/BackgroundHalftone.vue'
import BackgroundHollow from '@/components/backgrounds/BackgroundHollow.vue'
import BackgroundCorrupted from '@/components/backgrounds/BackgroundCorrupted.vue'
import BackgroundMissing from '@/components/backgrounds/BackgroundMissing.vue'
import BackgroundBauhaus from '@/components/backgrounds/BackgroundBauhaus.vue'
import BackgroundAbout from '@/components/backgrounds/backgroundAbout.vue'
import BackgroundGrid from '@/components/backgrounds/BackgroundGrid.vue'
import BackgroundTrees from '@/components/backgrounds/backgroundTrees.vue'

const backgrounds = [
  { name: 'Brutalist Poster Grid', file: 'BackgroundBauhaus.vue', comp: BackgroundBauhaus },
  { name: 'Agent Dossier', file: 'BackgroundAgent.vue', comp: BackgroundAgent },
  { name: 'Halftone + Knockout', file: 'BackgroundHalftone.vue', comp: BackgroundHalftone },
  { name: 'Corrupted Anomaly (Easter Egg)', file: 'BackgroundCorrupted.vue', comp: BackgroundCorrupted },
  { name: '404 Missing', file: 'BackgroundMissing.vue', comp: BackgroundMissing },
  { name: 'Hollow CRT Wall', file: 'BackgroundHollow.vue', comp: BackgroundHollow },
  { name: 'About Marquee', file: 'backgroundAbout.vue', comp: BackgroundAbout },
  { name: '3D Shader Grid', file: 'BackgroundGrid.vue', comp: BackgroundGrid },
  { name: 'Trees Wallpaper', file: 'backgroundTrees.vue', comp: BackgroundTrees },
]

const activeBg = shallowRef(backgrounds[0])
const sampleInput = ref('GNUI Design System v2.0')
const sampleTextarea = ref('Multi-line forum text input. Click here or type to verify zero layout shifting!')
const activeChip = ref('godot')
const copiedVar = ref<string | null>(null)

function copyColorVar(varName: string) {
  navigator.clipboard.writeText(`var(${varName})`)
  copiedVar.value = varName
  setTimeout(() => {
    if (copiedVar.value === varName) {
      copiedVar.value = null
    }
  }, 1800)
}

// Complete Endesga-64 Color Palette from src/assets/colors.css
const colorGroups = [
  {
    name: 'GREENS (Primary Accent & Nature)',
    colors: [
      { var: '--gn-green', hex: '#a2fa00', name: 'GN Green (Brand)' },
      { var: '--lighter-green', hex: '#d3fc7e', name: 'Lighter Green' },
      { var: '--light-green', hex: '#99e65f', name: 'Light Green (Primary)' },
      { var: '--green', hex: '#5ac54f', name: 'Green' },
      { var: '--dark-green', hex: '#33984b', name: 'Dark Green' },
      { var: '--darker-green', hex: '#1e6f50', name: 'Darker Green' },
      { var: '--darkest-green', hex: '#0c2e44', name: 'Darkest Green' },
    ],
  },
  {
    name: 'YELLOWS & ORANGES (Warnings, Hazards & Highlights)',
    colors: [
      { var: '--light-yellow', hex: '#ffeb57', name: 'Light Yellow' },
      { var: '--yellow', hex: '#ffc825', name: 'Yellow' },
      { var: '--dark-yellow', hex: '#ffa214', name: 'Dark Yellow' },
      { var: '--darker-yellow', hex: '#ed7614', name: 'Darker Yellow' },
      { var: '--light-orange', hex: '#edab50', name: 'Light Orange' },
      { var: '--orange', hex: '#e07438', name: 'Orange' },
      { var: '--dark-orange', hex: '#c64524', name: 'Dark Orange' },
      { var: '--darker-orange', hex: '#8e251d', name: 'Darker Orange' },
    ],
  },
  {
    name: 'REDS (Danger, Errors & Critical Status)',
    colors: [
      { var: '--lighter-red', hex: '#f68187', name: 'Lighter Red' },
      { var: '--light-red', hex: '#f5555d', name: 'Light Red' },
      { var: '--red', hex: '#ea323c', name: 'Red' },
      { var: '--dark-red', hex: '#c42430', name: 'Dark Red' },
      { var: '--darker-red', hex: '#891e2b', name: 'Darker Red' },
      { var: '--darkest-red', hex: '#571c27', name: 'Darkest Red' },
    ],
  },
  {
    name: 'BLUES (Tech, Cyan & Digital Accents)',
    colors: [
      { var: '--lighter-blue', hex: '#94fdff', name: 'Lighter Blue' },
      { var: '--light-blue', hex: '#0cf1ff', name: 'Light Blue' },
      { var: '--blue', hex: '#00cdf9', name: 'Blue' },
      { var: '--dark-blue', hex: '#0098dc', name: 'Dark Blue' },
      { var: '--darker-blue', hex: '#0069aa', name: 'Darker Blue' },
      { var: '--darkest-blue', hex: '#00396d', name: 'Darkest Blue' },
    ],
  },
  {
    name: 'BLUE-GRAYS (Dimmed Text & Slate Layers)',
    colors: [
      { var: '--lighter-blue-gray', hex: '#c7cfdd', name: 'Lighter Blue-Gray (Main Text)' },
      { var: '--light-blue-gray', hex: '#92a1b9', name: 'Light Blue-Gray (Secondary)' },
      { var: '--blue-gray', hex: '#424c6e', name: 'Blue-Gray' },
      { var: '--dark-blue-gray', hex: '#2a2f4e', name: 'Dark Blue-Gray' },
      { var: '--darker-blue-gray', hex: '#1a1932', name: 'Darker Blue-Gray' },
      { var: '--darkest-blue-gray', hex: '#0e071b', name: 'Darkest Blue-Gray' },
    ],
  },
  {
    name: 'GRAYS & NEUTRALS (Canvas, Surfaces & Borders)',
    colors: [
      { var: '--white', hex: '#ffffff', name: 'White' },
      { var: '--bright-gray', hex: '#b4b4b4', name: 'Bright Gray' },
      { var: '--lighter-gray', hex: '#858585', name: 'Lighter Gray' },
      { var: '--light-gray', hex: '#5d5d5d', name: 'Light Gray' },
      { var: '--gray', hex: '#3d3d3d', name: 'Gray' },
      { var: '--dark-gray', hex: '#272727', name: 'Dark Gray' },
      { var: '--darker-gray', hex: '#0c0d10', name: 'Darker Gray (Canvas)' },
      { var: '--black', hex: '#000000', name: 'Black' },
    ],
  },
]
</script>

<template>
  <div class="widgets-view-root">
    <!-- Active Background Underlay -->
    <component :is="activeBg.comp" />

    <ContentPanel :width="56" class="widgets-content">
      <!-- Page Banner -->
      <div class="page-title-wrap">
        <div class="page-tag">// DESIGN SYSTEM & STYLE STANDARDS</div>
        <h1 class="page-title">UI STANDARDS SHOWCASE</h1>
        <p class="page-subtitle">
          Unified style standard CSS preview with blue-ish dark gray surfaces, thick monospaced titles, and brutalist cards.
        </p>
      </div>

      <!-- 00. Background Switcher -->
      <section class="gn-section-box">
        <div class="gn-section-head">
          <div class="gn-head-left">
            <span class="gn-head-num">// 00</span>
            <h2 class="gn-head-title">CANVAS BACKGROUND PRESETS</h2>
          </div>
          <span class="gn-head-badge">9 PRESETS</span>
        </div>

        <p class="gn-body">
          Toggle backgrounds to check contrast, buttons, borders, and typography:
        </p>

        <div class="bg-switcher">
          <button
            v-for="bg in backgrounds"
            :key="bg.file"
            class="gn-btn"
            :class="{ active: activeBg.file === bg.file }"
            @click="activeBg = bg"
          >
            <span class="btn-title-row">
              <span>{{ bg.name }}</span>
            </span>
            <span class="btn-subtag">{{ bg.file }}</span>
          </button>
        </div>
      </section>

      <!-- 01. ALL CSS COLOR PALETTES (src/assets/colors.css) -->
      <section class="gn-section-box">
        <div class="gn-section-head">
          <div class="gn-head-left">
            <span class="gn-head-num">// 01</span>
            <h2 class="gn-head-title">COMPLETE CSS COLOR PALETTE</h2>
          </div>
          <span class="gn-head-badge">41 VARIABLES · ENDESGA-64</span>
        </div>

        <p class="gn-body">
          Every single CSS color from <code class="gn-code">src/assets/colors.css</code> rendered live via <code class="gn-code">var(--name)</code>. Click any swatch to copy its code:
        </p>

        <div v-for="group in colorGroups" :key="group.name" class="color-group-block">
          <div class="group-header">
            <span class="group-title">// {{ group.name }}</span>
            <span class="group-count">{{ group.colors.length }} SHADES</span>
          </div>

          <div class="swatches-grid">
            <div
              v-for="color in group.colors"
              :key="color.var"
              class="swatch-card"
              :class="{ 'just-copied': copiedVar === color.var }"
              @click="copyColorVar(color.var)"
            >
              <div
                class="swatch-color"
                :style="{ backgroundColor: `var(${color.var})` }"
              >
                <span v-if="copiedVar === color.var" class="copied-pill">COPIED!</span>
              </div>
              <div class="swatch-info">
                <span class="swatch-var">{{ color.var }}</span>
                <div class="swatch-sub">
                  <span class="swatch-hex">{{ color.hex }}</span>
                  <span class="swatch-name">{{ color.name }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 02. Typography & Hierarchy Standards -->
      <section class="gn-section-box">
        <div class="gn-section-head">
          <div class="gn-head-left">
            <span class="gn-head-num">// 02</span>
            <h2 class="gn-head-title">TYPOGRAPHY HIERARCHY</h2>
          </div>
          <span class="gn-head-badge">SPACE MONO · OSWALD</span>
        </div>

        <!-- Display Hero matching LogoGN.vue -->
        <div class="demo-subgroup">
          <div class="subgroup-label">// 02.A DISPLAY HERO (Consistent with LogoGN.vue)</div>
          <div class="hero-logo-box">
            <div class="gn-hero-logo">
              <img src="@/assets/icon.webp" alt="🎩" class="gn-hero-icon" />
              <div class="gn-hero-text">
                <div class="gn-hero-labels">
                  <span class="gn-hero-primary">GN</span>
                  <span class="gn-hero-separator">.</span>
                  <span class="gn-hero-secondary">ANIMATES</span>
                </div>
                <span class="gn-hero-subtitle">GNON.TOP // 018</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Section Headings with Thick Monospaced Font -->
        <div class="demo-subgroup">
          <div class="subgroup-label">// 02.B THICK MONOSPACED HEADINGS (Space Mono / JetBrains Mono)</div>
          <div class="headings-stack">
            <div class="heading-row">
              <span class="type-pill">H1 · 1.95rem</span>
              <div class="gn-h1">PRIMARY TITLE HEADER</div>
            </div>
            <div class="heading-row">
              <span class="type-pill">H2 · 1.50rem</span>
              <div class="gn-h2">SECONDARY SECTION HEADER</div>
            </div>
            <div class="heading-row">
              <span class="type-pill">H3 · 1.20rem</span>
              <div class="gn-h3">TERTIARY SUBSECTION TITLE</div>
            </div>
            <div class="heading-row">
              <span class="type-pill">H4 · 1.00rem</span>
              <div class="gn-h4">MICRO PANEL HEADER</div>
            </div>
          </div>
        </div>

        <!-- Technical Metadata -->
        <div class="demo-subgroup">
          <div class="subgroup-label">// 02.C TECHNICAL METADATA (JetBrains Mono)</div>
          <div class="gn-meta">
            <span class="slash">///</span>
            <span>FILIPINO</span>
            <span class="sep">·</span>
            <span>MALE</span>
            <span class="sep">·</span>
            <span>21 YEARS OLD</span>
            <span class="sep">·</span>
            <span>BUILD 2026.11</span>
          </div>
        </div>

        <!-- Body & Paragraphs -->
        <div class="demo-subgroup">
          <div class="subgroup-label">// 02.D BODY & PARAGRAPHS (Inter - Dimmed Off-White)</div>
          <p class="gn-lead">
            Lead paragraph style with <strong class="gn-hl">green highlight</strong> emphasis and balanced contrast.
          </p>
          <p class="gn-body">
            Standard paragraph text is dimmed to <code class="gn-code">#c7cfdd</code> (<code class="gn-code">--text-primary</code>) and secondary copy to <code class="gn-code">#8e9bb0</code> to eliminate glare against deep dark canvases.
          </p>
        </div>
      </section>

      <!-- 03. Containers & Brutalist Arsenal Cards -->
      <section class="gn-section-box">
        <div class="gn-section-head">
          <div class="gn-head-left">
            <span class="gn-head-num">// 03</span>
            <h2 class="gn-head-title">CONTAINERS & BRUTALIST CARDS</h2>
          </div>
          <span class="gn-head-badge">BAUHAUS POSTER STYLE</span>
        </div>

        <div class="demo-subgroup">
          <div class="subgroup-label">// 03.A SECTION BOX CONTAINER (.gn-section-box)</div>
          <p class="gn-body">
            Blue-ish dark gray surface (<code class="gn-code">rgba(12, 15, 20, 0.92)</code>) with diagonal pinstripes hatching, top green micro-accent bar, and backdrop blur.
          </p>
        </div>

        <div class="demo-subgroup">
          <div class="subgroup-label">// 03.B COMPACT BRUTALIST ARSENAL CARDS (.gn-card)</div>
          <div class="cards-preview-grid">
            <!-- Blender 3D -->
            <a href="https://www.blender.org/" target="_blank" rel="noopener noreferrer" class="gn-card">
              <div class="gn-card-left">
                <div class="gn-card-icon">
                  <Icon icon="simple-icons:blender" width="22" />
                </div>
                <div class="gn-card-content">
                  <div class="gn-card-title-row">
                    <span class="gn-card-title">BLENDER 3D</span>
                    <span class="gn-card-role">MODELING & RIGGING</span>
                  </div>
                  <p class="gn-card-desc">Character models, keyframe animation, and cinematic 3D assets</p>
                </div>
              </div>
              <div class="gn-card-right">
                <span class="gn-card-num">01</span>
                <Icon icon="material-symbols:arrow-outward" width="14" class="gn-card-arrow" />
              </div>
            </a>

            <!-- Godot Engine -->
            <a href="https://godotengine.org/" target="_blank" rel="noopener noreferrer" class="gn-card">
              <div class="gn-card-left">
                <div class="gn-card-icon">
                  <Icon icon="simple-icons:godotengine" width="22" />
                </div>
                <div class="gn-card-content">
                  <div class="gn-card-title-row">
                    <span class="gn-card-title">GODOT ENGINE</span>
                    <span class="gn-card-role">GAME DEVELOPMENT</span>
                  </div>
                  <p class="gn-card-desc">Indie games, gameplay logic, and custom interactive tools</p>
                </div>
              </div>
              <div class="gn-card-right">
                <span class="gn-card-num">02</span>
                <Icon icon="material-symbols:arrow-outward" width="14" class="gn-card-arrow" />
              </div>
            </a>

            <!-- Blockbench -->
            <a href="https://www.blockbench.net/" target="_blank" rel="noopener noreferrer" class="gn-card">
              <div class="gn-card-left">
                <div class="gn-card-icon">
                  <Icon icon="simple-icons:blockbench" width="22" />
                </div>
                <div class="gn-card-content">
                  <div class="gn-card-title-row">
                    <span class="gn-card-title">BLOCKBENCH</span>
                    <span class="gn-card-role">LOW-POLY & FIGURA</span>
                  </div>
                  <p class="gn-card-desc">Custom Minecraft resource packs and animated Figura avatars</p>
                </div>
              </div>
              <div class="gn-card-right">
                <span class="gn-card-num">03</span>
                <Icon icon="material-symbols:arrow-outward" width="14" class="gn-card-arrow" />
              </div>
            </a>

            <!-- Inkscape -->
            <a href="https://inkscape.org/" target="_blank" rel="noopener noreferrer" class="gn-card">
              <div class="gn-card-left">
                <div class="gn-card-icon">
                  <Icon icon="simple-icons:inkscape" width="22" />
                </div>
                <div class="gn-card-content">
                  <div class="gn-card-title-row">
                    <span class="gn-card-title">INKSCAPE</span>
                    <span class="gn-card-role">GRAPHIC DESIGN</span>
                  </div>
                  <p class="gn-card-desc">Vector graphics, stylized UI assets, and typography design</p>
                </div>
              </div>
              <div class="gn-card-right">
                <span class="gn-card-num">04</span>
                <Icon icon="material-symbols:arrow-outward" width="14" class="gn-card-arrow" />
              </div>
            </a>
          </div>
        </div>

        <div class="demo-subgroup">
          <div class="subgroup-label">// 03.C CALLOUT BANNER (.gn-callout)</div>
          <div class="gn-callout">
            <div class="gn-callout-icon">
              <Icon icon="simple-icons:sketchfab" width="26" />
            </div>
            <div class="gn-callout-info">
              <div class="gn-callout-tag">// SHOWCASE ARCHIVE</div>
              <p class="gn-callout-msg">
                Check out the <strong>Gallery</strong> section for the things I proudly made! All my work comes from hours of blood, sweat, and tears.
              </p>
            </div>
            <button class="gn-btn">
              <span class="btn-title-row">
                <span>VIEW GALLERY</span>
                <Icon icon="material-symbols:arrow-forward" width="14" />
              </span>
              <span class="btn-subtag">/gallery</span>
            </button>
          </div>
        </div>
      </section>

      <!-- 04. Buttons & Interactive Controls (Blue-ish Dark Gray) -->
      <section class="gn-section-box">
        <div class="gn-section-head">
          <div class="gn-head-left">
            <span class="gn-head-num">// 04</span>
            <h2 class="gn-head-title">BUTTONS & INTERACTIVE CONTROLS</h2>
          </div>
          <span class="gn-head-badge">BLUE-ISH DARK GRAY</span>
        </div>

        <div class="demo-subgroup">
          <div class="subgroup-label">// 04.A PRIMARY ACTION BUTTONS (.gn-btn) - ARCADE GLITCH HOVER</div>
          <p class="gn-body">
            All buttons use the standardized blue-ish dark gray (<code class="gn-code">rgba(12, 15, 20, 0.88)</code>) with the terminal flash glitch hover effect:
          </p>
          <div class="btn-demo-row">
            <button class="gn-btn">
              <span class="btn-title-row">
                <span>LAUNCH MISSION</span>
                <Icon icon="material-symbols:play-arrow" width="16" />
              </span>
              <span class="btn-subtag">EXECUTE_01</span>
            </button>

            <button class="gn-btn active">
              <span class="btn-title-row">
                <span>ACTIVE STATE</span>
                <Icon icon="material-symbols:check" width="16" />
              </span>
              <span class="btn-subtag">SELECTED</span>
            </button>

            <button class="gn-btn">
              <span class="btn-title-row">
                <span>VIEW DOSSIER</span>
              </span>
              <span class="btn-subtag">STATUS: 200 OK</span>
            </button>
          </div>
        </div>

        <div class="demo-subgroup">
          <div class="subgroup-label">// 04.B SECONDARY LINK BUTTONS (ButtonSecondary with Hazard Corners)</div>
          <div class="secondary-btn-stack">
            <ButtonSecondary
              icon="simple-icons:github"
              title="Github | Source Repositories, as GN68"
              to="https://github.com/GN68"
            />
            <ButtonSecondary
              icon="simple-icons:kofi"
              title="Ko-fi | Figura Avatars, as GN_ [+3 new]"
              to="https://ko-fi.com/gn_"
            />
          </div>
        </div>

        <div class="demo-subgroup">
          <div class="subgroup-label">// 04.C CHIP & GHOST BUTTONS</div>
          <div class="chips-demo-row">
            <button
              v-for="chip in ['godot', 'blender', 'blockbench', 'inkscape', 'aseprite']"
              :key="chip"
              class="gn-chip"
              :class="{ 'chip-selected': activeChip === chip }"
              @click="activeChip = chip"
            >
              <span>[ {{ chip.toUpperCase() }} ]</span>
            </button>

            <button class="gn-btn-ghost">
              <Icon icon="material-symbols:tune" width="14" />
              <span>GHOST BUTTON</span>
            </button>
          </div>
        </div>
      </section>

      <!-- 05. Themed Form Inputs (Zero Shift On Focus) -->
      <section class="gn-section-box">
        <div class="gn-section-head">
          <div class="gn-head-left">
            <span class="gn-head-num">// 05</span>
            <h2 class="gn-head-title">FORM INPUTS & FORUM TEXTAREA</h2>
          </div>
          <span class="gn-head-badge">ZERO LAYOUT SHIFT</span>
        </div>

        <div class="demo-subgroup">
          <div class="subgroup-label">// 05.A SINGLE LINE INPUT (.gn-input)</div>
          <div class="forms-demo-stack">
            <div class="input-wrap">
              <label class="input-label">// SYSTEM INPUT</label>
              <input v-model="sampleInput" type="text" class="gn-input" />
            </div>
          </div>
        </div>

        <div class="demo-subgroup">
          <div class="subgroup-label">// 05.B MULTI-LINE TEXTAREA (Fixed 1px border - no layout shifting)</div>
          <div class="forms-demo-stack">
            <div class="input-wrap">
              <label class="input-label">// FORUM / COMMENT TEXTAREA</label>
              <textarea v-model="sampleTextarea" rows="3" class="gn-input"></textarea>
            </div>
          </div>
        </div>
      </section>
    </ContentPanel>
  </div>
</template>

<style scoped>
.widgets-view-root {
  min-height: 100vh;
}

.widgets-content {
  padding-top: 1.5rem;
  padding-bottom: 4rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Page Banner */
.page-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 0.5rem;
}

.page-tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--text-accent);
}

.page-title {
  margin: 0;
  font-family: var(--font-title);
  font-size: 2.1rem;
  font-weight: 700;
  color: var(--text-primary);
  border-bottom: none;
  letter-spacing: -0.01em;
}

.page-subtitle {
  margin: 0;
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.45;
}

/* Background Switcher */
.bg-switcher {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

/* Color Palette Display */
.color-group-block {
  margin-top: 1.25rem;
  padding-top: 0.95rem;
  border-top: 1px solid var(--border-divider);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.group-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.group-title {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--text-accent);
  letter-spacing: 0.05em;
}

.group-count {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-muted);
  background: rgba(146, 161, 185, 0.08);
  border: 1px solid var(--border-subtle);
  padding: 0.1rem 0.4rem;
  border-radius: 2px;
}

.swatches-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.65rem;
}

.swatch-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.55rem;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  cursor: pointer;
  transition: all 0.12s ease;
  user-select: none;
}

.swatch-card:hover {
  border-color: var(--border-active);
  transform: translateY(-2px);
  background: var(--bg-card-hover);
}

.swatch-card.just-copied {
  border-color: var(--text-accent);
  box-shadow: 0 0 10px rgba(153, 230, 95, 0.35);
}

.swatch-color {
  height: 2.25rem;
  border-radius: 2px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.copied-pill {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 800;
  background: #000000;
  color: #ffffff;
  padding: 0.15rem 0.4rem;
  border-radius: 2px;
  letter-spacing: 0.05em;
}

.swatch-info {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

.swatch-var {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.swatch-sub {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem;
}

.swatch-hex {
  font-family: var(--font-mono);
  font-size: 0.66rem;
  color: var(--text-accent);
  text-transform: uppercase;
}

.swatch-name {
  font-size: 0.66rem;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: right;
}

/* Demo Subgroups */
.demo-subgroup {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-divider);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.subgroup-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-accent);
  letter-spacing: 0.06em;
}

.hero-logo-box {
  padding: 0.75rem 0;
}

/* Headings Stack */
.headings-stack {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.heading-row {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.type-pill {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  color: var(--text-muted);
  background: rgba(146, 161, 185, 0.08);
  border: 1px solid var(--border-subtle);
  padding: 0.15rem 0.5rem;
  border-radius: 2px;
  min-width: 6.5rem;
  text-align: center;
}

/* Cards Preview Grid */
.cards-preview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
}

/* Button Demos */
.btn-demo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.secondary-btn-stack {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-width: 32rem;
}

.chips-demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.chip-selected {
  background-color: var(--text-accent) !important;
  color: #000000 !important;
  border-color: var(--text-accent) !important;
}

/* Form Demo */
.forms-demo-stack {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  max-width: 34rem;
}

.input-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.input-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-secondary);
}

@media screen and (max-width: 900px) {
  .swatches-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .cards-preview-grid {
    grid-template-columns: 1fr;
  }

  .swatches-grid {
    grid-template-columns: 1fr;
  }

  .gn-hero-labels {
    font-size: 2.8rem;
  }

  .gn-hero-icon {
    width: 4rem;
    height: 4rem;
  }
}
</style>
