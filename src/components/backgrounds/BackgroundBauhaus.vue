<script setup lang="ts">
// Normal ZZZ Graphic Background #3: Urban Brutalist Poster Grid & Knockout Blocks
interface PosterTile {
  id: number
  num: string
  title: string
  sub: string
  variant: 'dark' | 'lime' | 'hatch' | 'outline'
}

const tiles: PosterTile[] = [
  { id: 1, num: '68', title: 'GREEN NEON', sub: 'GN ANIMATES // 3D ART', variant: 'dark' },
  { id: 2, num: '01', title: 'BLENDER 3D', sub: 'MODELING & RIGGING', variant: 'lime' },
  { id: 3, num: '02', title: 'GODOT ENGINE', sub: 'GAME DEVELOPMENT', variant: 'hatch' },
  { id: 4, num: '03', title: 'USER INTERFACE', sub: 'GNUI LIBRARY // V5', variant: 'outline' },
  { id: 5, num: '04', title: 'BLOCKBENCH', sub: 'FIGURA AVATARS', variant: 'dark' },
  { id: 6, num: '05', title: 'ANIMATION', sub: 'KEYFRAME & MOTION', variant: 'outline' },
  { id: 7, num: '06', title: 'ASEPRITE', sub: 'PIXEL ART & SPRITES', variant: 'lime' },
  { id: 8, num: '07', title: 'INKSCAPE', sub: 'GRAPHIC DESIGN', variant: 'dark' },
]
</script>

<template>
  <div class="zzz-bauhaus-bg" aria-hidden="true">
    <div class="poster-wall">
      <div v-for="row in 4" :key="row" class="poster-row" :class="{ reverse: row % 2 === 0 }">
        <div class="poster-track">
          <div
            v-for="(tile, idx) in [...tiles, ...tiles]"
            :key="`${row}-${idx}`"
            class="poster-card"
            :class="tile.variant"
          >
            <div class="card-top">
              <span class="card-num">{{ tile.num }}</span>
              <span class="card-bars">|||| || |||</span>
            </div>
            <div class="card-mid">{{ tile.title }}</div>
            <div class="card-bot">{{ tile.sub }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="pinstripe-mask"></div>
    <div class="vignette"></div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=JetBrains+Mono:wght@800&family=Orbitron:wght@900&display=swap');

.zzz-bauhaus-bg {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: -99;
  overflow: hidden;
  background-color: #08090b;
  pointer-events: none;
  user-select: none;
}

.poster-wall {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 175vw;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  transform: translate(-50%, -50%) rotate(-14deg);
  opacity: 0.3;
}

.poster-row {
  width: 100%;
  overflow: hidden;
}

.poster-track {
  display: flex;
  gap: 1.5rem;
  width: max-content;
  animation: posterDrift 580s linear infinite;
}

.poster-row.reverse .poster-track {
  animation-direction: reverse;
}

.poster-card {
  width: 24rem;
  height: 14rem;
  padding: 1.1rem 1.35rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border: 3px solid #242830;
  background: #14161b;
  color: #2c313b;
  flex-shrink: 0;
}

.poster-card.lime {
  background: var(--light-green);
  border-color: var(--light-green);
  color: #08090b;
}

.poster-card.hatch {
  background: repeating-linear-gradient(
    -45deg,
    #1c2026 0px,
    #1c2026 14px,
    #0e1014 14px,
    #0e1014 28px
  );
  border-color: var(--light-green);
  color: var(--light-green);
}

.poster-card.outline {
  background: transparent;
  border-color: #2c313b;
  color: #2c313b;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.card-num {
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  font-size: 4.4rem;
  line-height: 0.85;
}

.card-bars {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.9rem;
  font-weight: 800;
}

.card-mid {
  font-family: 'Archivo Black', sans-serif;
  font-size: 2.1rem;
  line-height: 1;
  letter-spacing: -0.02em;
}

.card-bot {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.pinstripe-mask {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    -45deg,
    transparent 0px,
    transparent 4px,
    rgba(8, 9, 11, 0.42) 4px,
    rgba(8, 9, 11, 0.42) 8px
  );
}

.vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 50%,
    transparent 35%,
    rgba(8, 9, 11, 0.82) 100%
  );
}

@keyframes posterDrift {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>
