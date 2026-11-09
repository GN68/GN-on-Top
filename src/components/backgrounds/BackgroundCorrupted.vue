<script setup lang="ts">
// Easter Egg Background: 3D-Rotated Brutalist Graphic Planes with 3D Parallax Chromatic Aberration
</script>

<template>
  <div class="zzz-corrupted-3d" aria-hidden="true">
    <div class="scene-3d">
      <!-- ==================== 3D PLANE A: Steeply Tilted Main Agent/Monument Slab ==================== -->
      <div class="plane-3d plane-a">
        <!-- Red Chromatic Channel (Recessed in Z) -->
        <div class="chroma-layer channel-r">
          <div class="marquee-3d">
            <span v-for="n in 2" :key="`ar-${n}`" class="slab-content">
              /// [ERR_68] GREEN NEON // GNUI // REALITY_DESYNC // 3D MODELING &amp; ANIMATION ///&nbsp;
            </span>
          </div>
          <div class="giant-blocks">
            <span>GN68</span>
            <span class="solid-box">FATAL // 018</span>
            <span>GNUI</span>
          </div>
        </div>

        <!-- Cyan Chromatic Channel (Extruded in Z) -->
        <div class="chroma-layer channel-b">
          <div class="marquee-3d">
            <span v-for="n in 2" :key="`ab-${n}`" class="slab-content">
              /// [ERR_68] GREEN NEON // GNUI // REALITY_DESYNC // 3D MODELING &amp; ANIMATION ///&nbsp;
            </span>
          </div>
          <div class="giant-blocks">
            <span>GN68</span>
            <span class="solid-box">FATAL // 018</span>
            <span>GNUI</span>
          </div>
        </div>

        <!-- Core Green / Charcoal Channel (Center Z) -->
        <div class="chroma-layer channel-g">
          <div class="marquee-3d">
            <span v-for="n in 2" :key="`ag-${n}`" class="slab-content">
              /// [ERR_68] GREEN NEON // GNUI // REALITY_DESYNC // 3D MODELING &amp; ANIMATION ///&nbsp;
            </span>
          </div>
          <div class="giant-blocks">
            <span>GN68</span>
            <span class="solid-box">FATAL // 018</span>
            <span>GNUI</span>
          </div>
        </div>
      </div>

      <!-- ==================== 3D PLANE B: Counter-Rotated Intersecting Graphic Ribbon ==================== -->
      <div class="plane-3d plane-b">
        <div class="chroma-layer channel-r">
          <div class="hazard-bar"></div>
          <div class="marquee-3d reverse">
            <span v-for="n in 2" :key="`br-${n}`" class="ribbon-text">
              VERTEX_BUFFER_CORRUPTED // BLENDER // GODOT // BLOCKBENCH // USER INTERFACE //&nbsp;
            </span>
          </div>
          <div class="hazard-bar"></div>
        </div>

        <div class="chroma-layer channel-b">
          <div class="hazard-bar"></div>
          <div class="marquee-3d reverse">
            <span v-for="n in 2" :key="`bb-${n}`" class="ribbon-text">
              VERTEX_BUFFER_CORRUPTED // BLENDER // GODOT // BLOCKBENCH // USER INTERFACE //&nbsp;
            </span>
          </div>
          <div class="hazard-bar"></div>
        </div>

        <div class="chroma-layer channel-g">
          <div class="hazard-bar"></div>
          <div class="marquee-3d reverse">
            <span v-for="n in 2" :key="`bg-${n}`" class="ribbon-text">
              VERTEX_BUFFER_CORRUPTED // BLENDER // GODOT // BLOCKBENCH // USER INTERFACE //&nbsp;
            </span>
          </div>
          <div class="hazard-bar"></div>
        </div>
      </div>

      <!-- ==================== 3D PLANE C: Deep Background Vertical/Tilted Monolith Wall ==================== -->
      <div class="plane-3d plane-c">
        <div class="chroma-layer channel-r">
          <div class="monolith-row">
            <span>[68] // GN ANIMATES // [UI] // [68] // GN ANIMATES // [UI] //&nbsp;</span>
          </div>
        </div>
        <div class="chroma-layer channel-b">
          <div class="monolith-row">
            <span>[68] // GN ANIMATES // [UI] // [68] // GN ANIMATES // [UI] //&nbsp;</span>
          </div>
        </div>
        <div class="chroma-layer channel-g">
          <div class="monolith-row">
            <span>[68] // GN ANIMATES // [UI] // [68] // GN ANIMATES // [UI] //&nbsp;</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Horizontal Glitch Slice Bars & CRT Pinstripe Mask -->
    <div class="glitch-slices">
      <div class="slice s1"></div>
      <div class="slice s2"></div>
      <div class="slice s3"></div>
    </div>
    <div class="diagonal-hatch"></div>
    <div class="corrupt-vignette"></div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=JetBrains+Mono:wght@800&family=Orbitron:wght@900&display=swap');

.zzz-corrupted-3d {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: -99;
  overflow: hidden;
  background-color: #050507;
  perspective: 680px;
  pointer-events: none;
  user-select: none;
}

.scene-3d {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  animation: cameraWarp3D 90s ease-in-out infinite alternate;
}

@keyframes cameraWarp3D {
  0% {
    transform: rotateX(16deg) rotateY(-18deg) rotateZ(-8deg) scale(1.08);
  }
  50% {
    transform: rotateX(-14deg) rotateY(22deg) rotateZ(6deg) scale(1.12);
  }
  100% {
    transform: rotateX(22deg) rotateY(15deg) rotateZ(-14deg) scale(1.08);
  }
}

.plane-3d {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 200vw;
  transform-style: preserve-3d;
}

/* Three intersecting 3D orientations so the geometry feels unnaturally warped in 3D space */
.plane-a {
  transform: translate3d(-50%, -62%, -40px) rotateX(32deg) rotateY(-24deg) rotateZ(-15deg);
}

.plane-b {
  transform: translate3d(-50%, 18%, 60px) rotateX(-28deg) rotateY(28deg) rotateZ(19deg);
}

.plane-c {
  transform: translate3d(-50%, -10%, -180px) rotateX(48deg) rotateY(12deg) rotateZ(-32deg);
}

/* RGB Chromatic Aberration Layers Separated in 3D Z-Depth */
.chroma-layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  mix-blend-mode: screen;
}

.channel-r {
  color: rgba(255, 38, 70, 0.36);
  border-color: rgba(255, 38, 70, 0.36);
  transform: translate3d(-14px, -6px, -38px);
  animation: rgbJitterR 18s steps(2, end) infinite;
}

.channel-b {
  color: rgba(12, 241, 255, 0.34);
  border-color: rgba(12, 241, 255, 0.34);
  transform: translate3d(14px, 6px, 38px);
  animation: rgbJitterB 22s steps(2, end) infinite;
}

.channel-g {
  position: relative;
  color: rgba(153, 230, 95, 0.38);
  border-color: rgba(153, 230, 95, 0.38);
  transform: translate3d(0, 0, 0);
}

@keyframes rgbJitterR {
  0%, 92%, 100% {
    transform: translate3d(-14px, -6px, -38px);
  }
  94% {
    transform: translate3d(-32px, 8px, -65px) skewX(8deg);
  }
  96% {
    transform: translate3d(18px, -12px, -20px);
  }
}

@keyframes rgbJitterB {
  0%, 88%, 100% {
    transform: translate3d(14px, 6px, 38px);
  }
  90% {
    transform: translate3d(36px, -10px, 70px) skewX(-10deg);
  }
  93% {
    transform: translate3d(-20px, 10px, 25px);
  }
}

/* Typography & Brutalist Blocks inside the 3D Planes */
.marquee-3d {
  display: flex;
  width: max-content;
  white-space: nowrap;
  animation: drift3D 480s linear infinite;
}

.marquee-3d.reverse {
  animation-direction: reverse;
}

.slab-content {
  font-family: 'JetBrains Mono', monospace;
  font-size: 2.2rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  padding: 0.6rem 0;
  border-top: 3px solid currentColor;
  border-bottom: 3px solid currentColor;
}

.giant-blocks {
  display: flex;
  align-items: center;
  gap: 3rem;
  margin-top: 1rem;
  font-family: 'Orbitron', 'Archivo Black', sans-serif;
  font-weight: 900;
  font-size: 14rem;
  line-height: 0.85;
}

.solid-box {
  font-size: 5rem;
  padding: 1.2rem 2.2rem;
  border: 6px solid currentColor;
  transform: skewX(-14deg);
}

.hazard-bar {
  height: 22px;
  width: 100%;
  background: repeating-linear-gradient(
    -45deg,
    currentColor 0px,
    currentColor 16px,
    transparent 16px,
    transparent 32px
  );
}

.ribbon-text {
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  font-size: 5.5rem;
  line-height: 1.05;
  padding: 0.4rem 0;
}

.monolith-row {
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  font-size: 16rem;
  line-height: 0.85;
  white-space: nowrap;
  opacity: 0.55;
}

/* Glitch Slice Tears */
.glitch-slices {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.slice {
  position: absolute;
  left: 0;
  width: 100%;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 38, 70, 0.12) 25%,
    rgba(153, 230, 95, 0.18) 50%,
    rgba(12, 241, 255, 0.12) 75%,
    transparent 100%
  );
  mix-blend-mode: screen;
}

.slice.s1 {
  top: 22%;
  height: 3px;
}

.slice.s2 {
  top: 58%;
  height: 6px;
}

.slice.s3 {
  top: 81%;
  height: 2px;
}

.diagonal-hatch {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    -45deg,
    transparent 0px,
    transparent 4px,
    rgba(5, 5, 7, 0.48) 4px,
    rgba(5, 5, 7, 0.48) 8px
  );
}

.corrupt-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 50%,
    transparent 30%,
    rgba(5, 5, 7, 0.88) 100%
  );
}

@keyframes drift3D {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>
