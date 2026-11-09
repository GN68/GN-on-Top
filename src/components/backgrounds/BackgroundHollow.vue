<script setup lang="ts">
// Zenless Zone Zero inspired HDD System / Retro CRT Monitor Wall Background
interface TvCell {
  id: number
  code: string
  type: 'idle' | 'active-lime' | 'hazard' | 'signal' | 'static'
  delay: string
}

const totalCells = 48
const labels = ['GN68', 'GNUI', '3D_ART', 'REC ●', 'BLENDER', 'GODOT', 'ANIM', 'UI_DEV', 'OK //', "BALLS", "CHICKEN NUGGET"]

const cells: TvCell[] = Array.from({ length: totalCells }, (_, i) => {
  let type: TvCell['type'] = 'idle'
  if (i % 11 === 2) type = 'active-lime'
  else if (i % 13 === 5) type = 'hazard'
  else if (i % 7 === 0) type = 'signal'
  else if (i % 5 === 3) type = 'static'

  return {
    id: i,
    code: labels[i % labels.length],
    type,
    delay: `${(i % 9) * 4.5}s`,
  }
})
</script>

<template>
  <div class="zzz-hollow-bg" aria-hidden="true">
    <div class="crt-wall-plane">
      <div
        v-for="cell in cells"
        :key="cell.id"
        class="crt-unit"
        :class="cell.type"
        :style="{ animationDelay: cell.delay }"
      >
        <div class="crt-bezel">
          <div class="crt-screen">
            <span class="crt-code">{{ cell.code }}</span>
            <span v-if="cell.type === 'active-lime'" class="crt-big-glyph">GN</span>
            <span v-else-if="cell.type === 'signal'" class="crt-wave">≈≈≈</span>
          </div>
        </div>
      </div>
    </div>

    <div class="scanline-wash"></div>
    <div class="hollow-vignette"></div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Kanit:ital,wght@1,900&family=JetBrains+Mono:wght@700;800&display=swap');

.zzz-hollow-bg {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: -99;
  overflow: hidden;
  background-color: #090a0d;
  perspective: 900px;
  pointer-events: none;
  user-select: none;
}

.crt-wall-plane {
  position: absolute;
  top: -18%;
  left: -14%;
  width: 128%;
  height: 136%;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  grid-auto-rows: 1fr;
  gap: 0.75rem;
  transform: rotateX(14deg) rotateZ(-8deg);
  opacity: 0.34;
}

.crt-unit {
  background: #14161c;
  border: 2px solid #262a34;
  border-radius: 0.65rem;
  padding: 0.4rem;
  box-shadow: inset 0 0 12px rgba(0, 0, 0, 0.8);
  display: flex;
}

.crt-bezel {
  flex: 1;
  background: #0c0d11;
  border: 1.5px solid #1f232c;
  border-radius: 0.4rem;
  overflow: hidden;
  position: relative;
  display: flex;
}

.crt-screen {
  flex: 1;
  padding: 0.45rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  font-family: 'JetBrains Mono', monospace;
}

.crt-code {
  font-size: 0.65rem;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.25);
  letter-spacing: 0.08em;
}

.crt-big-glyph {
  font-family: 'Kanit', sans-serif;
  font-size: 2.2rem;
  font-weight: 900;
  font-style: italic;
  line-height: 0.9;
  align-self: flex-end;
  color: #090a0d;
}

.crt-wave {
  font-size: 1.1rem;
  color: var(--light-green);
  align-self: center;
  opacity: 0.65;
}

/* Cell Variants */
.crt-unit.active-lime {
  border-color: var(--light-green);
  box-shadow: 0 0 24px rgba(153, 230, 95, 0.22);
  animation: tvPulse 45s ease-in-out infinite;
}

.crt-unit.active-lime .crt-screen {
  background: var(--light-green);
}

.crt-unit.active-lime .crt-code {
  color: #090a0d;
}

.crt-unit.hazard .crt-screen {
  background: repeating-linear-gradient(
    -45deg,
    rgba(153, 230, 95, 0.2) 0px,
    rgba(153, 230, 95, 0.2) 10px,
    #0c0d11 10px,
    #0c0d11 20px
  );
}

.crt-unit.hazard .crt-code {
  color: var(--light-green);
}

.crt-unit.signal {
  border-color: rgba(153, 230, 95, 0.4);
  animation: tvFlicker 60s infinite;
}

.crt-unit.static .crt-screen {
  background-image: radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 6px 6px;
}

@keyframes tvPulse {
  0%,
  100% {
    opacity: 0.9;
  }
  50% {
    opacity: 0.35;
  }
}

@keyframes tvFlicker {
  0%,
  92%,
  100% {
    opacity: 1;
  }
  94% {
    opacity: 0.25;
  }
  96% {
    opacity: 0.85;
  }
}

.scanline-wash {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 3px,
    rgba(0, 0, 0, 0.35) 4px
  );
}

.hollow-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(9, 10, 13, 0.25) 0%,
    rgba(9, 10, 13, 0.9) 88%
  );
}

@media (max-width: 768px) {
  .crt-wall-plane {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
