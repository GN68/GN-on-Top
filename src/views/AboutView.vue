<script setup lang="ts">
import ContentPanel from '@/components/ContentPanel.vue'
import ButtonSecondary from '@/components/buttons/ButtonSecondary.vue'
import { Icon } from '@iconify/vue'

interface ToolItem {
  num: string
  name: string
  role: string
  desc: string
  url: string
  icon: string
}

const tools: ToolItem[] = [
  {
    num: '01',
    name: 'Blender 3D',
    role: 'MODELING & ANIMATION',
    desc: 'Making models and animating 3D characters for films & assets',
    url: 'https://www.blender.org/',
    icon: 'simple-icons:blender',
  },
  {
    num: '02',
    name: 'Godot Engine',
    role: 'GAME DEVELOPMENT',
    desc: 'Making games, gameplay systems & interactive tools',
    url: 'https://godotengine.org/',
    icon: 'simple-icons:godotengine',
  },
  {
    num: '03',
    name: 'Blockbench',
    role: 'LOW-POLY & FIGURA',
    desc: 'Custom low-poly models, Minecraft resource packs & avatars',
    url: 'https://www.blockbench.net/',
    icon: 'simple-icons:blockbench',
  },
  {
    num: '04',
    name: 'Inkscape',
    role: 'GRAPHIC DESIGN',
    desc: 'Vector graphics, stylized UI design & vector branding',
    url: 'https://inkscape.org/',
    icon: 'simple-icons:inkscape',
  },
  {
    num: '05',
    name: 'Aseprite',
    role: 'PIXEL ART & SPRITES',
    desc: 'Hand-crafted pixel art sprites & frame-by-frame animation',
    url: 'https://www.aseprite.org/',
    icon: 'simple-icons:aseprite',
  },
  {
    num: '06',
    name: 'DaVinci Resolve',
    role: 'FILM & VIDEO EDITING',
    desc: 'Editing cinematic films, video montage, and color grading',
    url: 'https://www.blackmagicdesign.com/products/davinciresolve',
    icon: 'simple-icons:davinciresolve',
  },
]
</script>

<template>
  <ContentPanel :width="54" class="about-page">
    <!-- Section 1: Profile Box -->
    <section class="section-box profile-box">
      <div class="profile-header-tag">
        <span class="box-tag">// 01 DOSSIER</span>
        <span class="box-serial">ID: GN-018</span>
      </div>

      <div class="profile-content">
        <div class="avatar-wrap">
          <img src="@/assets/icons/gn.webp" alt="GN Profile" class="profile-icon" />
          <div class="avatar-ring"></div>
        </div>

        <div class="side-info">
          <h1 class="nameplate">
            <span class="gn-brand">GN</span><span class="gn-anim">ANIMATES</span>
          </h1>

          <div class="profile-meta">
            <span class="meta-slash">///</span>
            <span>FILIPINO</span>
            <span class="meta-sep">·</span>
            <span>MALE</span>
            <span class="meta-sep">·</span>
            <span>21 YEARS OLD</span>
          </div>

          <p class="profile-bio">
            Sup, I'm Marc; aka <strong class="hl">GN</strong>. You may know me as
            <strong class="hl">GNUI</strong>, <strong class="hl">GN68s</strong>, or
            <strong class="hl">GNanimates</strong>.
          </p>
        </div>
      </div>
    </section>

    <!-- Section 2: Interests n' Hobbies (Tool Arsenal) -->
    <section class="section-box">
      <div class="section-head">
        <div class="head-left">
          <span class="head-num">// 02</span>
          <h2 class="head-title">INTERESTS N' HOBBIES</h2>
        </div>
        <span class="head-badge">CREATIVE STACK</span>
      </div>

      <div class="arsenal-intro">
        <p class="intro-main">
          I am a <strong class="hl">3D Digital Artist</strong> and a
          <strong class="hl">Programmer</strong>.
        </p>
        <p class="intro-sub">
          Here is my primary arsenal of tools and crafts I work with daily:
        </p>
      </div>

      <div class="tools-grid">
        <a
          v-for="tool in tools"
          :key="tool.num"
          :href="tool.url"
          target="_blank"
          rel="noopener noreferrer"
          class="tool-card"
        >
          <div class="card-edge-accent"></div>
          <div class="card-head">
            <div class="card-num-wrap">
              <span class="tool-num">{{ tool.num }}</span>
              <span class="tool-role">{{ tool.role }}</span>
            </div>
            <Icon icon="material-symbols:arrow-outward" class="link-arrow" width="16" />
          </div>

          <div class="card-body">
            <div class="icon-wrap">
              <Icon :icon="tool.icon" width="28" class="tool-icon" />
            </div>
            <div class="tool-details">
              <h3 class="tool-name">{{ tool.name }}</h3>
              <p class="tool-desc">{{ tool.desc }}</p>
            </div>
          </div>
        </a>
      </div>

      <div class="gallery-callout">
        <div class="callout-icon-col">
          <Icon icon="simple-icons:sketchfab" width="24" class="callout-icon" />
        </div>
        <div class="callout-info">
          <div class="callout-tag">// SHOWCASE ARCHIVE</div>
          <p class="callout-msg">
            Check out the <strong>Gallery</strong> section for the things I proudly made! All my
            work are from hours of blood, sweat, and tears.
          </p>
        </div>
        <RouterLink to="/gallery" class="callout-action">
          <span class="btn-main">
            <span>VIEW GALLERY</span>
            <Icon icon="material-symbols:arrow-forward" width="14" />
          </span>
          <span class="file-tag">/gallery</span>
        </RouterLink>
      </div>
    </section>

    <!-- Section 3: Merged Shops & Socials (Two Columns) -->
    <section class="section-box">
      <div class="section-head">
        <div class="head-left">
          <span class="head-num">// 03</span>
          <h2 class="head-title">NETWORKS & REPOSITORIES</h2>
        </div>
        <span class="head-badge">CHANNELS</span>
      </div>

      <div class="shops-socials-grid">
        <div class="link-column">
          <div class="col-header">
            <span class="col-tag">// 03.A</span>
            <h3 class="col-title">SHOPS</h3>
          </div>
          <div class="buttons-stack">
            <ButtonSecondary
              class="linkBtns"
              icon="simple-icons:kofi"
              title="Ko-fi    | Figura Avatars, as GN_ [+3 new]"
              to="https://ko-fi.com/gn_"
            />
            <ButtonSecondary
              class="linkBtns"
              icon="simple-icons:itchdotio"
              title="Itch.io  | My Games, as gnui.itch.io [+1 new]"
              to="https://gnui.itch.io"
            />
            <ButtonSecondary
              class="linkBtns"
              icon="simple-icons:modrinth"
              title="Modrinth | My MC Resource Packs, GN"
              to="https://modrinth.com/user/GN"
            />
            <ButtonSecondary
              class="linkBtns"
              icon="simple-icons:sketchfab"
              title="Fab      | My Models [Empty]"
              to="https://modrinth.com/user/GN"
            />
          </div>
        </div>

        <div class="link-column">
          <div class="col-header">
            <span class="col-tag">// 03.B</span>
            <h3 class="col-title">SOCIALS</h3>
          </div>
          <div class="buttons-stack">
            <ButtonSecondary
              class="linkBtns"
              icon="simple-icons:bluesky"
              title="Bluesky  | Rarely used, as gnon.top"
              to="https://bsky.app/profile/gnon.top"
            />
            <ButtonSecondary
              class="linkBtns"
              icon="simple-icons:discord"
              title="Discord  | My Discord, as @GN68s"
              to="https://discord.com/"
            />
            <ButtonSecondary
              class="linkBtns"
              icon="simple-icons:gmail"
              title="Email    | My Work Email, as gn@gnon.top"
              to="mailto:mail@gnon.top"
            />
            <ButtonSecondary
              class="linkBtns"
              icon="simple-icons:github"
              title="Github   | My Repositories, as GN68"
              to="https://github.com/GN68"
            />
            <ButtonSecondary
              class="linkBtns"
              icon="simple-icons:youtube"
              title="Youtube  | My Animations, as GNanimates"
              to="https://www.youtube.com/@GNamimates"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: Education Box -->
    <section class="section-box">
      <div class="section-head">
        <div class="head-left">
          <span class="head-num">// 04</span>
          <h2 class="head-title">EDUCATION</h2>
        </div>
        <span class="head-badge">ACADEMICS</span>
      </div>

      <div class="education-card">
        <div class="edu-badge-icon">
          <Icon icon="material-symbols:school-outline" width="30" />
        </div>
        <div class="edu-text">
          <div class="edu-degree">Bachelor of Science in Computer Science</div>
          <p class="edu-desc">
            Currently in my <strong class="hl">3rd Year of College</strong>! Focusing on programming,
            interactive systems, and computer graphics.
          </p>
        </div>
      </div>
    </section>

    <!-- Hidden Vent Link -->
    <div class="secret-spacer">
      <a href="vent/" class="ven">...</a>
    </div>
  </ContentPanel>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700;800&family=Orbitron:wght@700;800;900&display=swap');

.about-page {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  padding-top: 1.5rem;
  padding-bottom: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

/* Section Box Base */
.section-box {
  position: relative;
  background-color: rgba(12, 14, 18, 0.92);
  background-image: repeating-linear-gradient(
    -45deg,
    rgba(255, 255, 255, 0.01) 0px,
    rgba(255, 255, 255, 0.01) 8px,
    transparent 9px,
    transparent 16px
  );
  border: 1px solid rgba(146, 146, 146, 0.18);
  border-radius: 6px;
  padding: 1.5rem 1.75rem;
  backdrop-filter: blur(12px);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.35);
  overflow: hidden;
}

.section-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 2.25rem;
  height: 2px;
  background-color: var(--light-green);
}

/* Section Headers */
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.15rem;
  padding-bottom: 0.55rem;
  border-bottom: 1px solid rgba(146, 146, 146, 0.12);
}

.head-left {
  display: flex;
  align-items: baseline;
  gap: 0.65rem;
}

.head-num {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--light-green);
  letter-spacing: 0.05em;
}

.head-title {
  margin: 0;
  font-family: 'Archivo Black', 'Orbitron', sans-serif;
  font-size: 1.3rem;
  font-weight: 900;
  letter-spacing: 0.03em;
  color: var(--lighter-blue-gray);
  text-transform: uppercase;
  border-bottom: none;
  padding: 0;
}

.head-badge {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  padding: 0.2rem 0.5rem;
  border-radius: 2px;
  color: var(--light-blue-gray);
  background-color: rgba(146, 161, 146, 0.08);
  border: 1px solid rgba(146, 161, 185, 0.15);
}

/* Highlights & Text Tuning */
.hl {
  color: var(--light-green);
  font-weight: 600;
}

/* Profile Box */
.profile-header-tag {
  display: flex;
  justify-content: space-between;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--light-blue-gray);
  margin-bottom: 1rem;
  letter-spacing: 0.06em;
}

.profile-content {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1.75rem;
}

.avatar-wrap {
  position: relative;
  flex-shrink: 0;
}

.profile-icon {
  border-radius: 999rem;
  width: 9rem;
  height: 9rem;
  object-fit: cover;
  display: block;
  border: 2px solid rgba(153, 230, 95, 0.5);
  box-shadow: 0 0 24px rgba(153, 230, 95, 0.2);
}

.side-info {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
}

.nameplate {
  margin: 0;
  font-family: 'Orbitron', 'Archivo Black', sans-serif;
  font-weight: 900;
  font-size: 3.8rem;
  line-height: 0.95;
  letter-spacing: -0.01em;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  border-bottom: none;
  padding: 0;
}

.gn-brand {
  color: var(--light-green);
  font-style: oblique 5deg;
  text-shadow: 0 0 1.25rem rgba(153, 230, 95, 0.45);
}

.gn-anim {
  font-size: 3rem;
  color: var(--lighter-blue-gray);
  letter-spacing: 0.02em;
}

.profile-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--light-blue-gray);
  letter-spacing: 0.06em;
  flex-wrap: wrap;
}

.meta-slash {
  color: var(--light-green);
}

.meta-sep {
  color: rgba(146, 161, 185, 0.4);
}

.profile-bio {
  margin: 0.25rem 0 0 0;
  font-size: 1.02rem;
  line-height: 1.55;
  color: #a4afc1;
}

/* Interests / Arsenal Section */
.arsenal-intro {
  margin-bottom: 1.25rem;
}

.intro-main {
  font-size: 1.08rem;
  color: var(--lighter-blue-gray);
  margin: 0 0 0.25rem 0;
  line-height: 1.4;
}

.intro-sub {
  font-size: 0.88rem;
  color: #8b97ab;
  margin: 0;
  line-height: 1.4;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
  margin-bottom: 1.25rem;
}

.tool-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 0.95rem 1.05rem;
  border-radius: 4px;
  background-color: rgba(7, 8, 10, 0.55);
  border: 1px solid rgba(146, 161, 185, 0.14);
  text-decoration: none;
  transition: all 0.15s ease-in-out;
  overflow: hidden;
}

.card-edge-accent {
  position: absolute;
  top: 0;
  left: 0;
  width: 3px;
  height: 0;
  background-color: var(--light-green);
  transition: height 0.15s ease;
}

.tool-card:hover {
  background-color: rgba(15, 18, 24, 0.85);
  border-color: rgba(153, 230, 95, 0.4);
  transform: translateY(-2px);
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.4);
}

.tool-card:hover .card-edge-accent {
  height: 100%;
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.65rem;
}

.card-num-wrap {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.tool-num {
  font-family: 'JetBrains Mono', monospace;
  font-weight: 800;
  font-size: 0.78rem;
  color: var(--light-green);
}

.tool-role {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #8b97ab;
  background: rgba(146, 161, 185, 0.08);
  padding: 0.1rem 0.4rem;
  border-radius: 2px;
}

.link-arrow {
  color: var(--light-blue-gray);
  transition: all 0.15s ease;
}

.tool-card:hover .link-arrow {
  color: var(--light-green);
  transform: translate(2px, -2px);
}

.card-body {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.icon-wrap {
  width: 2.25rem;
  height: 2.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 4px;
  background: rgba(146, 161, 185, 0.06);
  border: 1px solid rgba(146, 161, 185, 0.1);
}

.tool-icon {
  color: var(--lighter-blue-gray);
  transition: color 0.15s ease;
}

.tool-card:hover .tool-icon {
  color: var(--light-green);
}

.tool-details {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.tool-name {
  margin: 0 0 0.2rem 0;
  font-family: 'Archivo Black', 'Orbitron', sans-serif;
  font-size: 1.05rem;
  color: var(--lighter-blue-gray);
  font-weight: 900;
  letter-spacing: 0.02em;
  border-bottom: none;
  padding: 0;
}

.tool-desc {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.4;
  color: #8a96a9;
}

/* Gallery Callout */
.gallery-callout {
  display: flex;
  align-items: center;
  gap: 1.15rem;
  padding: 1rem 1.25rem;
  border-radius: 4px;
  background: rgba(153, 230, 95, 0.04);
  border: 1px solid rgba(153, 230, 95, 0.2);
  margin-top: 0.5rem;
}

.callout-icon-col {
  flex-shrink: 0;
  color: var(--light-green);
}

.callout-info {
  flex: 1;
}

.callout-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--light-green);
  letter-spacing: 0.08em;
  margin-bottom: 0.2rem;
}

.callout-msg {
  margin: 0;
  font-size: 0.88rem;
  color: #a4afc1;
  line-height: 1.45;
}

.callout-msg strong {
  color: var(--lighter-blue-gray);
}

.callout-action {
  position: relative;
  border-radius: 0;
  box-sizing: border-box;
  margin: 0;
  padding: 0.6rem 1.2rem;
  background: rgba(19, 19, 19, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.2);
  cursor: pointer;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.15rem;
  text-decoration: none;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: var(--lighter-blue-gray);
  white-space: nowrap;
  flex-shrink: 0;
  transition: border-color 0.15s ease;
}

.callout-action .btn-main {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 700;
}

.callout-action .file-tag {
  font-size: 0.7rem;
  opacity: 0.65;
}

.callout-action:hover {
  animation: buttonPress 0.2s;
  background-color: var(--light-green);
  color: black;
  border-color: white;
}

.callout-action:hover .file-tag {
  color: black;
  opacity: 0.85;
}

@keyframes buttonPress {
  0% {
    background: black;
    color: white;
  }
  25% {
    background: white;
    color: black;
  }
  50% {
    background: black;
    color: white;
  }
}

/* Shops & Socials Grid */
.shops-socials-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.link-column {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.col-header {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
  margin-bottom: 0.65rem;
  padding-bottom: 0.35rem;
  border-bottom: 1px solid rgba(146, 161, 185, 0.1);
}

.col-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--light-green);
}

.col-title {
  margin: 0;
  font-family: 'Archivo Black', 'Orbitron', sans-serif;
  font-size: 1.05rem;
  font-weight: 900;
  color: var(--lighter-blue-gray);
  letter-spacing: 0.04em;
  border-bottom: none;
  padding: 0;
}

.buttons-stack {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

/* Education Card */
.education-card {
  display: flex;
  align-items: flex-start;
  gap: 1.15rem;
  padding: 1.1rem 1.25rem;
  border-radius: 4px;
  background-color: rgba(7, 8, 10, 0.5);
  border: 1px solid rgba(146, 161, 185, 0.12);
}

.edu-badge-icon {
  width: 2.75rem;
  height: 2.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 4px;
  background: rgba(153, 230, 95, 0.08);
  border: 1px solid rgba(153, 230, 95, 0.25);
  color: var(--light-green);
}

.edu-text {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.edu-degree {
  font-family: 'Archivo Black', 'Orbitron', sans-serif;
  font-size: 1.1rem;
  color: var(--lighter-blue-gray);
  font-weight: 900;
  letter-spacing: 0.02em;
}

.edu-desc {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.5;
  color: #8e9bb0;
}

/* Secret Vent Link */
.secret-spacer {
  margin-top: 8rem;
  text-align: center;
}

.ven {
  color: rgba(146, 161, 185, 0.25);
  text-decoration: none;
  font-family: monospace;
}

.ven:hover {
  color: var(--light-green);
}

/* Responsive */
@media screen and (max-width: 768px) {
  .tools-grid {
    grid-template-columns: 1fr;
  }

  .shops-socials-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .gallery-callout {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.85rem;
  }

  .callout-action {
    align-self: flex-start;
  }
}

@media screen and (max-width: 600px) {
  .profile-content {
    flex-direction: column;
    text-align: center;
  }

  .profile-meta {
    justify-content: center;
  }

  .nameplate {
    justify-content: center;
    font-size: 3.2rem;
  }

  .gn-anim {
    font-size: 2.5rem;
  }

  .section-box {
    padding: 1.25rem 1rem;
  }
}
</style>
