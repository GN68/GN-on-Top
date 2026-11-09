<script setup lang="ts">
// Agent Screen Background — Full Viewport (Top Band + Middle Margin + Bottom Band) with GN's Website & About Me Terms
</script>

<template>
  <div class="zzz-agent-bg" aria-hidden="true">
    <div class="tilted-plane">
      <div class="marquee-loop top-band">
        <div v-for="i in 2" :key="`top-${i}`" class="agent-unit">
          <div class="tier-monument">
            <span class="monument-glyph">GN</span>
            <span class="monument-block"></span>
            <span class="monument-glyph">68</span>
            <span class="monument-block"></span>
            <span class="monument-glyph">UI</span>
          </div>

          <div class="tier-emblem-row">
            <div class="slashes">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div class="stencil-readout">
              <span class="bracket">[</span>
              <span class="num">8</span>
              <span class="bracket">]</span>
            </div>

            <div class="big-z">GN</div>

            <div class="stacked-box">
              <span>GN68</span>
              <span>GNUI</span>
              <span>MARC</span>
            </div>

            <div class="agent-name-group">
              <div class="agent-name">GREEN NEON // GN ANIMATES</div>
              <div class="agent-underline"></div>
            </div>
          </div>

          <div class="tier-lore-row">
            <div class="lore-col">
              <div class="lore-micro-bar">
                <span class="micro-slashes">////////</span>
                <span class="micro-tag">GN68</span>
              </div>
              <p>3D DIGITAL ARTIST &amp; PROGRAMMER // MAKING GAMES AND TOOLS WITH GODOT.</p>
              <p>3D MODELING &amp; CHARACTER ANIMATION IN BLENDER AND BLOCKBENCH.</p>
            </div>

            <div class="lore-col">
              <div class="lore-micro-bar">
                <span class="micro-slashes">////////</span>
                <span class="micro-tag">GNUI</span>
              </div>
              <p>USER INTERFACE DESIGN // GRAPHIC DESIGN IN INKSCAPE // SPRITES IN ASEPRITE.</p>
              <p>EDITING FILMS WITH BLENDER &amp; DAVINCI RESOLVE // 3RD YEAR COMPUTER SCIENCE.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="middle-margin-gap"></div>

      <div class="marquee-loop bottom-band">
        <div v-for="i in 2" :key="`bot-${i}`" class="agent-unit">
          <div class="tier-lore-row">
            <div class="lore-col">
              <div class="lore-micro-bar">
                <span class="micro-slashes">////////</span>
                <span class="micro-tag">3D</span>
              </div>
              <p>ALL MY WORK ARE FROM HOURS OF BLOOD, SWEAT, AND TEARS.</p>
              <p>FIGURA AVATARS // MINECRAFT RESOURCE PACKS // OPEN SOURCE LIBRARIES.</p>
            </div>

            <div class="lore-col">
              <div class="lore-micro-bar">
                <span class="micro-slashes">////////</span>
                <span class="micro-tag">DEV</span>
              </div>
              <p>GREEN NEON // USER INTERFACE // ANIMATION // 3D MODELING // GAME DEV.</p>
              <p>BLENDER // BLOCKBENCH // GODOT ENGINE // INKSCAPE // ASEPRITE // LUA.</p>
            </div>
          </div>

          <div class="tier-emblem-row">
            <div class="agent-name-group">
              <div class="agent-name">3D MODELING &amp; ANIMATION</div>
              <div class="agent-underline"></div>
            </div>

            <div class="slashes">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div class="stencil-readout">
              <span class="bracket">[</span>
              <span class="num">3</span>
              <span class="bracket">]</span>
            </div>

            <div class="big-z">UI</div>

            <div class="stacked-box">
              <span>GODOT</span>
              <span>BLEND</span>
              <span>BLOCK</span>
            </div>
          </div>

          <div class="tier-monument bottom-crop">
            <span class="monument-block"></span>
            <span class="monument-glyph">GNUI</span>
            <span class="monument-block"></span>
            <span class="monument-glyph">3D</span>
          </div>
        </div>
      </div>
    </div>

    <div class="diagonal-hatch-mask"></div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Orbitron:wght@900&family=Roboto+Condensed:wght@700&display=swap');

.zzz-agent-bg {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: -99;
  overflow: hidden;
  background-color: #060608;
  user-select: none;
  pointer-events: none;
}

.tilted-plane {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 160vw;
  display: flex;
  flex-direction: column;
  transform: translate(-50%, -50%) rotate(-14deg);
}

/* Middle Margin between Top Half and Bottom Half */
.middle-margin-gap {
  height: 6.5rem;
  width: 100%;
}

.marquee-loop {
  display: flex;
  width: max-content;
}

.marquee-loop.top-band {
  animation: agentDrift 600s linear infinite;
}

.marquee-loop.bottom-band {
  animation: agentDrift 650s linear infinite reverse;
}

.agent-unit {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding-right: 6rem;
  color: #202226;
}

/* TIER 1: Giant Monumental Cropped Shapes */
.tier-monument {
  display: flex;
  align-items: flex-end;
  gap: 2.5rem;
  height: 20rem;
  overflow: hidden;
  margin-bottom: -1rem;
}

.tier-monument.bottom-crop {
  align-items: flex-start;
  margin-bottom: 0;
  margin-top: -0.5rem;
}

.monument-glyph {
  font-family: 'Orbitron', 'Archivo Black', sans-serif;
  font-weight: 900;
  font-size: 26rem;
  line-height: 0.78;
  letter-spacing: -0.04em;
  color: #1c1e22;
}

.monument-block {
  width: 18rem;
  height: 18rem;
  background-color: #1c1e22;
  clip-path: polygon(0 18%, 35% 18%, 42% 0, 100% 0, 100% 100%, 0 100%);
}

/* TIER 2: Signature ZZZ Emblem Row */
.tier-emblem-row {
  display: flex;
  align-items: stretch;
  gap: 1.4rem;
  height: 7.5rem;
}

.slashes {
  display: flex;
  gap: 0.65rem;
  align-items: center;
  padding-right: 0.5rem;
}

.slashes span {
  width: 1.5rem;
  height: 100%;
  background-color: #222428;
  transform: skewX(-18deg);
}

.stencil-readout {
  display: flex;
  align-items: center;
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  font-size: 6.8rem;
  line-height: 1;
  color: #222428;
  letter-spacing: -0.05em;
}

.stencil-readout .bracket {
  font-size: 6.2rem;
}

.big-z {
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  font-size: 7.6rem;
  line-height: 0.92;
  color: #222428;
  display: flex;
  align-items: center;
}

.stacked-box {
  background-color: #222428;
  color: #060608;
  padding: 0.45rem 0.75rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  font-family: 'Archivo Black', sans-serif;
  font-size: 1.65rem;
  line-height: 0.92;
  letter-spacing: -0.02em;
}

.agent-name-group {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.agent-name {
  font-family: 'Orbitron', 'Archivo Black', sans-serif;
  font-weight: 900;
  font-size: 5.4rem;
  line-height: 0.88;
  letter-spacing: 0.02em;
  color: #222428;
  white-space: nowrap;
}

.agent-underline {
  width: 100%;
  height: 1.25rem;
  background-color: #222428;
}

/* TIER 3: Lore Columns */
.tier-lore-row {
  display: flex;
  gap: 5rem;
  margin-top: 0.4rem;
}

.lore-col {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.lore-micro-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  margin-bottom: 0.2rem;
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 700;
  font-size: 0.95rem;
  color: #222428;
}

.micro-slashes {
  letter-spacing: 0.05em;
}

.micro-tag {
  background-color: #222428;
  color: #060608;
  padding: 0.05rem 0.35rem;
  font-size: 0.85rem;
  font-weight: 900;
}

.lore-col p {
  margin: 0;
  font-family: 'Roboto Condensed', sans-serif;
  font-weight: 700;
  font-size: 1.55rem;
  line-height: 1.15;
  letter-spacing: 0.03em;
  color: #1f2125;
  text-transform: uppercase;
  white-space: nowrap;
}

/* Diagonal Pinstripe Hatch Mask (Gives all gray shapes the ZZZ striped texture) */
.diagonal-hatch-mask {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    -45deg,
    transparent 0px,
    transparent 4px,
    rgba(6, 6, 8, 0.48) 4px,
    rgba(6, 6, 8, 0.48) 8px
  );
  pointer-events: none;
}

@keyframes agentDrift {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
</style>
