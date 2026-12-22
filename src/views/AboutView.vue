<script setup lang="ts">
import ContentPanel from '@/components/ContentPanel.vue'
import SmartLink from '@/components/utils/SmartLink.vue'
import SupportersWordCloud from '@/components/SupportersWordCloud.vue'
import { Icon } from '@iconify/vue'
import { ref } from 'vue'

interface CardItem {
  num: string
  name: string
  role: string
  desc: string
  url: string
  icon: string
}

const weapons: CardItem[] = [
  {
    num: '01',
    name: 'Blender 3D',
    role: 'MODELING & FILMS',
    desc: 'Where I make 3D Characters and Films!',
    url: 'https://www.blender.org/',
    icon: 'simple-icons:blender',
  },
  {
    num: '02',
    name: 'VS Code',
    role: 'PROGRAMMING',
    desc: 'My main editor for anything and everything',
    url: 'https://code.visualstudio.com/',
    icon: 'simple-icons:visualstudiocode',
  },

  {
    num: '03',
    name: 'Blockbench',
    role: 'BLOCKY & MINECRAFT',
    desc: 'Custom Minecraft RPs and Figua avatars',
    url: 'https://www.blockbench.net/',
    icon: 'simple-icons:blockbench',
  },
  {
    num: '04',
    name: 'Aseprite',
    role: 'PIXEL ART & SPRITES',
    desc: 'Where I do my pixel arts for Minecraft',
    url: 'https://www.aseprite.org/',
    icon: 'simple-icons:aseprite',
  },
  {
    num: '05',
    name: 'Godot Engine',
    role: 'GAME DEVELOPMENT',
    desc: 'Making simple games, and funny tools',
    url: 'https://godotengine.org/',
    icon: 'simple-icons:godotengine',
  },
  
  
  {
    num: '06',
    name: 'Audacity',
    role: 'AUDIO DESIGN',
    desc: 'Where I compress or edit audio files',
    url: 'https://inkscape.org/',
    icon: 'simple-icons:audacity',
  },
  {
    num: '07',
    name: 'Intellij Idea',
    role: 'programming Java',
    desc: 'My main editor for java',
    url: 'https://code.visualstudio.com/',
    icon: 'simple-icons:intellijidea',
  },
  {
    num: '08',
    name: 'Inkscape',
    role: 'GRAPHIC DESIGN',
    desc: 'Vector arts, UI assets, and stupid emojis',
    url: 'https://inkscape.org/',
    icon: 'simple-icons:inkscape',
  },
]

const shops: CardItem[] = [
  {
    num: '01',
    name: 'Ko-fi',
    role: 'GN_',
    desc: 'Figura Avatars [+3 new]',
    url: 'https://ko-fi.com/gn_',
    icon: 'simple-icons:kofi',
  },
  {
    num: '02',
    name: 'Itch.io',
    role: 'gnui.itch.io',
    desc: 'My Games [+1 new]',
    url: 'https://gnui.itch.io',
    icon: 'simple-icons:itchdotio',
  },
  {
    num: '03',
    name: 'Modrinth',
    role: 'GN',
    desc: 'My MC Resource Packs',
    url: 'https://modrinth.com/user/GN',
    icon: 'simple-icons:modrinth',
  },
  {
    num: '04',
    name: 'Youtube',
    role: 'GNanimates',
    desc: 'My Animations',
    url: 'https://www.youtube.com/@GN68s',
    icon: 'simple-icons:youtube',
  },
]

const socials: CardItem[] = [
  {
    num: '01',
    name: 'Bluesky',
    role: 'gnon.top',
    desc: 'Rarely used',
    url: 'https://bsky.app/profile/gnon.top',
    icon: 'simple-icons:bluesky',
  },
  {
    num: '02',
    name: 'Discord',
    role: '@GN68s',
    desc: 'My Discord',
    url: 'https://discord.com/',
    icon: 'simple-icons:discord',
  },
  {
    num: '03',
    name: 'Email',
    role: 'gn@gnon.top',
    desc: 'My Work Email',
    url: 'mailto:mail@gnon.top',
    icon: 'simple-icons:gmail',
  },
  {
    num: '04',
    name: 'Github',
    role: 'GN68',
    desc: 'My Repositories',
    url: 'https://github.com/GN68',
    icon: 'simple-icons:github',
  },
]

const openSourceProjects: CardItem[] = [
  {
    num: '01',
    name: 'Vue.js',
    role: 'FRAMEWORK',
    desc: 'Reactive UI framework & client routing',
    url: 'https://vuejs.org/',
    icon: 'simple-icons:vuedotjs',
  },
  {
    num: '02',
    name: 'Vite',
    role: 'BUILD TOOL',
    desc: 'Blazing-fast dev server and bundler',
    url: 'https://vite.dev/',
    icon: 'simple-icons:vite',
  },
  {
    num: '03',
    name: 'Iconify',
    role: 'ICONS',
    desc: 'Unified icon framework across the site',
    url: 'https://iconify.design/',
    icon: 'simple-icons:iconify',
  },
  {
    num: '04',
    name: 'Three.js',
    role: '3D & WEBGL',
    desc: '3D WebGL backgrounds with TresJS',
    url: 'https://threejs.org/',
    icon: 'simple-icons:threedotjs',
  },
  {
    num: '06',
    name: 'Unified',
    role: 'MARKDOWN',
    desc: 'Remark & Rehype docs rendering engine',
    url: 'https://unifiedjs.com/',
    icon: 'simple-icons:markdown',
  },
  {
    num: '07',
    name: 'ESLint & Oxlint',
    role: 'LINTING',
    desc: 'Catching bugs before they hit prod',
    url: 'https://eslint.org/',
    icon: 'simple-icons:eslint',
  },
  {
    num: '08',
    name: 'Google Fonts',
    role: 'TYPOGRAPHY',
    desc: 'Space Mono, JetBrains Mono & Inter',
    url: 'https://fonts.google.com/',
    icon: 'simple-icons:googlefonts',
  },
]

const isOpen = ref(false)
</script>

<template>
  <ContentPanel :width="54" class="about-page">
    <div class="bigassmargin"></div>
    <div class="profile-content">
      <div class="avatar-wrap">
        <img src="@/assets/icons/gn pfp.png" v-if="isOpen" alt="GN Profile" class="profile-icon" />
        <img src="@/assets/icons/gn.webp" v-else alt="GN Profile" class="profile-icon" />
        <button @click="isOpen = !isOpen" class="pfp-btn-toggle" type="button" aria-label="Toggle profile picture"></button>
      </div>
      <div class="side-info">
        <div class="gn-hero-logo">
          <h1 class="gn-hero-labels">
            <span class="gn-hero-primary">GN</span>
            <span class="gn-hero-separator">.</span>
            <span class="gn-hero-secondary">ANIMATES</span>
          </h1>
        </div>

        <div class="profile-meta">
          <span class="meta-slash">///</span>
          <span>FILIPINO</span>
          <span class="meta-sep">·</span>
          <span>HE/HIM</span>
          <span class="meta-sep">·</span>
          <span>21</span>
        </div>

        <p class="profile-bio">
          Sup, I'm Marc; aka <strong class="hl">GN</strong>. You may know me as
          <strong class="hl">GNUI</strong>, <strong class="hl">GN68s</strong>, or
          <strong class="hl">GNanimates</strong>.
        </p>
      </div>
    </div>
    
    <div class="gn-callout">
      <div class="gn-callout-icon">
        <Icon icon="boxicons:triangle" width="64" />
      </div>
      <div class="gn-callout-info">
        <div class="gn-callout-tag">SHOWCASE ARCHIVE</div>
        <p class="gn-callout-msg">
          pls out the <strong>Gallery</strong> section for the things I proudly made! All my
          work comes from hours of blood, sweat, and washing machines.
        </p>
      </div>
      <SmartLink to="/archives" class="gn-btn about-action-btn">
        <span class="btn-title-row">
          <span>VIEW ARCHIVE</span>
          <Icon icon="material-symbols:arrow-forward" width="14" />
        </span>
        <span class="btn-subtag">/archive</span>
      </SmartLink>
    </div>

    <section class="gn-section-box">
      <div class="gn-section-head">
        <div class="gn-head-left">
          <span class="gn-head-num"><Icon icon="boxicons:light-bulb-alt-2" width="32" /></span>
          <h2 class="gn-head-title">INTERESTS N' HOBBIES</h2>
        </div>
      </div>

      <div class="arsenal-intro">
        <p class="intro-main">
          I am a
          <strong class="hl">3D Digital Artist</strong>, a
          <strong class="hl">Animator</strong>, and a
          <strong class="hl">Programmer</strong>!
        </p>
        <p class="intro-sub">
          Here is my primary arsenal of tools and weapons I use to make my beautiful abominations:
        </p>
      </div>

      <div class="tools-grid">
        <a v-for="tool in weapons" :key="tool.num" :href="tool.url" target="_blank" rel="noopener noreferrer"
          class="gn-card about-card">
          <div class="gn-card-left">
            <div class="gn-card-icon">
              <Icon :icon="tool.icon" width="22" />
            </div>
            <div class="gn-card-content">
              <div class="gn-card-title-row">
                <span class="gn-card-title">{{ tool.name }}</span>
                <span class="gn-card-role">{{ tool.role }}</span>
              </div>
              <p class="gn-card-desc">{{ tool.desc }}</p>
            </div>
          </div>
          <div class="gn-card-right">
            <span class="gn-card-num">{{ tool.num }}</span>
            <Icon icon="material-symbols:arrow-outward" width="14" class="gn-card-arrow" />
          </div>
        </a>
      </div>
    </section>

    <section class="gn-section-box">
      <div class="gn-section-head">
        <div class="gn-head-left">
          <span class="gn-head-num"><Icon icon="at-icons:anvil" width="32" /></span>
          <h2 class="gn-head-title">NETWORKS & REPOSITORIES</h2>
        </div>
        <span class="gn-head-badge">CHANNELS</span>
      </div>

      <div class="shops-socials-grid">
        <div class="link-column">
          <div class="col-header">
            <span class="col-tag">03.A</span>
            <h3 class="col-title">SHOPS</h3>
          </div>
          <div class="buttons-stack">
            <a
              v-for="item in shops"
              :key="item.name"
              :href="item.url"
              target="_blank"
              rel="noopener noreferrer"
              class="gn-card about-card"
            >
              <div class="gn-card-left">
                <div class="gn-card-icon">
                  <Icon :icon="item.icon" width="22" />
                </div>
                <div class="gn-card-content">
                  <div class="gn-card-title-row">
                    <span class="gn-card-title">{{ item.name }}</span>
                    <span class="gn-card-role">{{ item.role }}</span>
                  </div>
                  <p class="gn-card-desc">{{ item.desc }}</p>
                </div>
              </div>
              <div class="gn-card-right">
                <span class="gn-card-num">{{ item.num }}</span>
                <Icon icon="material-symbols:arrow-outward" width="14" class="gn-card-arrow" />
              </div>
            </a>
          </div>
        </div>


        <div class="link-column">
          <div class="col-header">
            <span class="col-tag">03.B</span>
            <h3 class="col-title">SOCIALS</h3>
          </div>
          <div class="buttons-stack">
            <a
              v-for="item in socials"
              :key="item.name"
              :href="item.url"
              :target="item.url.startsWith('mailto:') ? undefined : '_blank'"
              :rel="item.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
              class="gn-card about-card"
            >
              <div class="gn-card-left">
                <div class="gn-card-icon">
                  <Icon :icon="item.icon" width="22" />
                </div>
                <div class="gn-card-content">
                  <div class="gn-card-title-row">
                    <span class="gn-card-title">{{ item.name }}</span>
                    <span class="gn-card-role">{{ item.role }}</span>
                  </div>
                  <p class="gn-card-desc">{{ item.desc }}</p>
                </div>
              </div>
              <div class="gn-card-right">
                <span class="gn-card-num">{{ item.num }}</span>
                <Icon icon="material-symbols:arrow-outward" width="14" class="gn-card-arrow" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="gn-section-box">
      <div class="gn-section-head">
        <div class="gn-head-left">
          <span class="gn-head-num"><Icon icon="simple-icons:kofi" width="32" /></span>
          <h2 class="gn-head-title">MY SUPPORTERS</h2>
        </div>
        <a class="support-link" href="https://ko-fi.com/gn_" target="_blank" rel="noopener noreferrer">
          <Icon icon="simple-icons:kofi" width="15" />
          <span>Support me! on Ko-fi</span>
        </a>
        
        <span class="gn-head-badge">&lt;3</span>
      </div>
      thankyou to all my ko-fi supporters! they make my passion worth doing!
      <SupportersWordCloud />

    </section>
    
    <section class="gn-section-box">
      <div class="gn-section-head">
        <div class="gn-head-left">
          <span class="gn-head-num">
            <Icon icon="uix:friend-request-game" width="32" />
          </span>
          <h2 class="gn-head-title">Friends</h2>
        </div>
        <span class="gn-head-badge">BAZINGA</span>
      </div>
      <p>Check out the websites of my friends, more people should have their own personal websites</p>
      <div class="cards">
        <a class="card" href="https://solstice.gay" target="_blank" rel="noopener noreferrer"><img src="/friends/solstice.gay.png" /></a>
        <a class="card" href="https://beangal.dev/" target="_blank" rel="noopener noreferrer"><img src="/friends/beangal.dev.png" /></a>
        <a class="card" href="https://applejuiceyy.github.io/" target="_blank" rel="noopener noreferrer">Applejuice</a>
        <a class="card" href="https://4p5.nz/" target="_blank" rel="noopener noreferrer">4P5</a>
        <a class="card" href="https://notamoderator.codeberg.page/" target="_blank" rel="noopener noreferrer">NotAMod</a>
      
      </div>
    </section>

    <section class="gn-section-box">
      <div class="gn-section-head">
        <div class="gn-head-left">
          <span class="gn-head-num"><Icon icon="material-symbols:school" width="32" /></span>
          <h2 class="gn-head-title">EDUCATION</h2>
        </div>
        <span class="gn-head-badge">ACADEMICS</span>
      </div>

      <div class="education-card">
        <div class="edu-badge-icon">
          <Icon icon="material-symbols:school-outline" width="30" />
        </div>
        <div class="edu-text">
          <div class="edu-degree">Bachelor of Science in Computer Science</div>
          <p class="edu-desc">
            Currently in my <strong class="hl">3rd Year of College</strong>! Staying strong because this is LITERALLY
            all I do all day
          </p>
        </div>
      </div>
    </section>

    <section class="gn-section-box">
      <div class="gn-section-head">
        <div class="gn-head-left">
          <span class="gn-head-num"><Icon icon="material-symbols:terminal" width="32" /></span>
          <h2 class="gn-head-title">OPEN SOURCE</h2>
        </div>
        <span class="gn-head-badge">BUILT_WITH</span>
      </div>

      <div class="arsenal-intro">
        <p class="intro-main">
          Hella massive thankyou to the open-source projects and their respective maintainers for making my abomination website possible!
        </p>
      </div>

      <div class="tools-grid oss-grid">
        <a
          v-for="project in openSourceProjects"
          :key="project.num"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="gn-card about-card"
        >
          <div class="gn-card-left">
            <div class="gn-card-icon">
              <Icon :icon="project.icon" width="22" />
            </div>
            <div class="gn-card-content">
              <div class="gn-card-title-row">
                <span class="gn-card-title">{{ project.name }}</span>
                <span class="gn-card-role">{{ project.role }}</span>
              </div>
              <p class="gn-card-desc">{{ project.desc }}</p>
            </div>
          </div>
          <div class="gn-card-right">
            <span class="gn-card-num">{{ project.num }}</span>
            <Icon icon="material-symbols:arrow-outward" width="14" class="gn-card-arrow" />
          </div>
        </a>
      </div>
    </section>

    <div class="secret-spacer">
      <a href="vent/" class="ven">...</a>
    </div>
  </ContentPanel>
</template>

<style scoped>
.cards {
  display: flex;
  gap: 1rem;
}

.card {
  display: flex;
  box-sizing:border-box;
  border: 1px solid rgba(100, 209, 58, 0.144);
  width: 88px; 
  height: 31px;
  justify-content: center;
  align-items: center;
}

.about-page {
  padding-top: 1.5rem;
  padding-bottom: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.bigassmargin {
  height: 11rem;
}

.support-link {
  display: inline-flex;
  box-sizing: border-box;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  height: 2.25rem;
  padding: 0 0.9rem;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text-primary);
  white-space: nowrap;
  flex-shrink: 0;
  text-decoration: none;
  transition: all 0.12s ease;
}

.support-link:hover {
  opacity: 1;
  animation: buttonPress 0.2s;
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: rgba(153, 230, 95, 0.08);
}

/* Unified About Buttons & Cards (gn-card structure + tag-dropdown-btn hover) */
.gn-btn.about-action-btn {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  transition: all 0.12s ease;
}

.gn-btn.about-action-btn:hover {
  opacity: 1;
  animation: buttonPress 0.2s;
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: rgba(153, 230, 95, 0.08);
}

.gn-btn.about-action-btn:hover .btn-subtag {
  color: inherit;
  opacity: 0.8;
}

.gn-card.about-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  transition: all 0.12s ease;
}

.gn-card.about-card::before {
  display: none;
}

.gn-card.about-card:hover {
  opacity: 1;
  transform: none;
  box-shadow: none;
  animation: buttonPress 0.2s;
  border-color: var(--border-focus);
  color: var(--text-accent);
  background: rgba(153, 230, 95, 0.08);
}

.gn-card.about-card .gn-card-title {
  transition: color 0.12s ease;
}

.gn-card.about-card:hover .gn-card-title {
  color: inherit;
}

.gn-card.about-card:hover .gn-card-icon {
  color: inherit;
  border-color: var(--border-focus);
  background: rgba(153, 230, 95, 0.1);
}

.gn-card.about-card:hover .gn-card-arrow {
  color: inherit;
  transform: translate(2px, -2px);
}

.gn-card.about-card:hover .gn-card-num {
  color: inherit;
  opacity: 0.75;
}

/* Highlights */
.hl {
  color: var(--text-accent);
  font-weight: 600;
}

/* Profile Box */
.profile-header-tag {
  display: flex;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--text-secondary);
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
  border-radius: 5rem;
  width: 8.5rem;
  height: 8.5rem;
  object-fit: cover;
  display: block;
  border: 2px solid rgba(75, 75, 75, 0.5);
  box-shadow: 0 0 24px rgba(177, 177, 177, 0.2);
}

.pfp-btn-toggle {
  position: absolute;
  bottom: 0.3rem;
  right: 0.3rem;
  box-sizing: border-box;
  width: 1.5rem;
  height: 1.5rem;
  padding: 0;
  border-radius: 1rem;
}

.h2-icons {
  height: 2rem;
  width: 2rem;
  transform: translate(0, 0.3rem);
}

.side-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  min-width: 0;
}

.gn-hero-labels {
  font-size: 4rem;
  margin: 0;
  border-bottom: none;
}

.profile-meta {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-secondary);
  letter-spacing: 0.06em;
  flex-wrap: wrap;
}

.meta-slash {
  color: var(--text-accent);
}

.meta-sep {
  color: rgba(146, 161, 185, 0.4);
}

.profile-bio {
  margin: 0.25rem 0 0 0;
  font-size: 1rem;
  line-height: 1.55;
  color: var(--text-secondary);
}

/* Interests / Arsenal Section */
.arsenal-intro {
  margin-bottom: 1.25rem;
}

.intro-main {
  font-size: 1.05rem;
  color: var(--text-primary);
  margin: 0 0 0.25rem 0;
  line-height: 1.4;
}

.intro-sub {
  font-size: 0.88rem;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.4;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
  margin-bottom: 1.25rem;
}

.oss-grid {
  margin-bottom: 0;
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
  border-bottom: 1px solid var(--border-divider);
}

.col-tag {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-accent);
}

.col-title {
  margin: 0;
  font-family: var(--font-title);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.01em;
  border-bottom: none;
  padding: 0;
}

.buttons-stack {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

/* Education Card */
.education-card {
  display: flex;
  align-items: flex-start;
  gap: 1.15rem;
  padding: 1rem 1.25rem;
  border-radius: 3px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-subtle);
}

.edu-badge-icon {
  width: 2.75rem;
  height: 2.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 3px;
  background: rgba(153, 230, 95, 0.08);
  border: 1px solid rgba(153, 230, 95, 0.25);
  color: var(--text-accent);
}

.edu-text {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.edu-degree {
  font-family: var(--font-title);
  font-size: 1.05rem;
  color: var(--text-primary);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.edu-desc {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

/* Secret Vent Link */
.secret-spacer {
  margin-top: 8rem;
  text-align: center;
}

.ven {
  color: rgba(146, 161, 185, 0.25);
  text-decoration: none;
  font-family: var(--font-mono);
}

.ven:hover {
  color: var(--text-accent);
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
}

@media screen and (max-width: 600px) {
  .profile-content {
    flex-direction: column;
    text-align: center;
  }

  .side-info {
    align-items: center;
  }

  .profile-meta {
    justify-content: center;
  }

  .gn-hero-labels {
    font-size: 2.4rem;
  }
}
</style>
