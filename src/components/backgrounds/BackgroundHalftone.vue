<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)
let animId = 0

interface StripBand {
  offset: number
  thickness: number
  speed: number
  color: string
  hasThinCompanion?: boolean
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let width = (canvas.width = window.innerWidth)
  let height = (canvas.height = window.innerHeight)

  const handleResize = () => {
    if (!canvas) return
    width = canvas.width = window.innerWidth
    height = canvas.height = window.innerHeight
  }

  window.addEventListener('resize', handleResize)

  const gridSpacing = 96
  const angle = (-22 * Math.PI) / 180
  const cosA = Math.cos(angle)
  const sinA = Math.sin(angle)

  const bands: StripBand[] = [
    { offset: 0.15, thickness: 150, speed: 0.00018, color: '#99e65f', hasThinCompanion: true },
    { offset: 0.42, thickness: 64, speed: 0.00012, color: '#5ac54f', hasThinCompanion: false },
    { offset: 0.68, thickness: 195, speed: 0.00022, color: '#99e65f', hasThinCompanion: true },
    { offset: 0.88, thickness: 44, speed: 0.00015, color: '#d3fc7e', hasThinCompanion: false },
  ]

  const render = () => {
    ctx.fillStyle = '#0c0d10'
    ctx.fillRect(0, 0, width, height)

    const diagSpan = Math.hypot(width, height) * 1.4
    const cx = width * 0.5
    const cy = height * 0.5

    const activeStrips = bands.map((b) => {
      b.offset = (b.offset + b.speed) % 1
      const pos = (b.offset - 0.5) * diagSpan
      return {
        ...b,
        pos,
      }
    })

    const cols = Math.ceil(width / gridSpacing) + 1
    const rows = Math.ceil(height / gridSpacing) + 1
    const offsetX = (width % gridSpacing) * 0.5
    const offsetY = (height % gridSpacing) * 0.5

    ctx.strokeStyle = 'rgba(153, 230, 95, 0.24)'
    ctx.lineWidth = 2
    ctx.beginPath()
    const baseArm = 6
    for (let r = 0; r < rows; r++) {
      const y = offsetY + r * gridSpacing
      for (let c = 0; c < cols; c++) {
        const x = offsetX + c * gridSpacing
        ctx.moveTo(x - baseArm, y)
        ctx.lineTo(x + baseArm, y)
        ctx.moveTo(x, y - baseArm)
        ctx.lineTo(x, y + baseArm)
      }
    }
    ctx.stroke()

    for (const s of activeStrips) {
      ctx.save()

      ctx.translate(cx, cy)
      ctx.rotate(angle)

      ctx.beginPath()
      ctx.rect(-diagSpan, s.pos - s.thickness * 0.5, diagSpan * 2, s.thickness)
      if (s.hasThinCompanion) {
        ctx.rect(-diagSpan, s.pos + s.thickness * 0.5 + 12, diagSpan * 2, 14)
      }

      ctx.fillStyle = s.color
      ctx.fill()

      ctx.clip()

      ctx.setTransform(1, 0, 0, 1, 0, 0)

      ctx.strokeStyle = '#090a0c'
      ctx.lineWidth = 3.5
      ctx.beginPath()
      for (let r = 0; r < rows; r++) {
        const y = offsetY + r * gridSpacing
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * gridSpacing

          const dx = x - cx
          const dy = y - cy
          const perpY = -dx * sinA + dy * cosA
          const distFromStripCenter = Math.abs(perpY - s.pos)
          const halfT = s.thickness * 0.5

          let arm = 8
          if (distFromStripCenter < halfT) {
            const centerFactor = 1 - distFromStripCenter / halfT
            arm = 7 + centerFactor * 4
          }

          ctx.moveTo(x - arm, y)
          ctx.lineTo(x + arm, y)
          ctx.moveTo(x, y - arm)
          ctx.lineTo(x, y + arm)
        }
      }
      ctx.stroke()

      ctx.restore()
    }

    animId = requestAnimationFrame(render)
  }

  animId = requestAnimationFrame(render)

  onBeforeUnmount(() => {
    cancelAnimationFrame(animId)
    window.removeEventListener('resize', handleResize)
  })
})
</script>

<template>
  <div class="zzz-halftone-bg" aria-hidden="true">
    <canvas ref="canvasRef" class="halftone-canvas"></canvas>
    <div class="vignette"></div>
  </div>
</template>

<style scoped>
.zzz-halftone-bg {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: -99;
  overflow: hidden;
  background-color: #0c0d10;
  pointer-events: none;
  user-select: none;
}

.halftone-canvas {
  width: 100%;
  height: 100%;
  display: block;
}

.vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle at 50% 50%,
    transparent 45%,
    rgba(8, 9, 12, 0.72) 100%
  );
}
</style>
