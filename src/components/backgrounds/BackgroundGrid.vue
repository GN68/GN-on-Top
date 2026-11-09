<script setup lang="ts">
import { TresCanvas, useRenderLoop } from '@tresjs/core'
import { shallowRef } from 'vue'
import * as THREE from 'three'

const uniforms = {
  uTime: { value: 0 },
}

const material = shallowRef<THREE.ShaderMaterial | null>(null)

const { onLoop } = useRenderLoop()

onLoop(({ delta }) => {
  if (material.value) {
    material.value.uniforms.uTime.value += delta
  }
})
</script>

<script lang="ts">
export const vertexShader = `
varying vec2 vUv;

void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vUv = uv;
}`

export const fragmentShader = `
uniform float uTime;
uniform vec2 uResolution;
varying vec2 vUv;

const vec3 color1 = vec3(0.045, 0.048, 0.055);
const vec3 color2 = vec3(0.08, 0.086, 0.098);
// --light-green (#99e65f)
const vec3 lightGreen = vec3(0.6, 0.902, 0.373);

const float zoom = 90.0;
const float pi = 3.14159265;

void main() {
  vec2 p = vUv * zoom;
  // 0.1x speed
  p.y += uTime * 0.05;

  float d = sin(p.x * pi) * sin(p.y * pi);
  float tile = clamp(d * 500.0, 0.0, 1.0);

  // Diagonal ZZZ light-green radar sweep across the grid (0.1x speed)
  float sweep = sin((vUv.x * 10.0 - vUv.y * 14.0) + uTime * 0.16) * 0.5 + 0.5;
  float glow = pow(sweep, 9.0) * 0.16;

  vec3 baseCol = mix(color1, color2, tile);
  vec3 finalCol = mix(baseCol, lightGreen, glow * (1.0 - tile));

  gl_FragColor = vec4(finalCol, 1.0);
}
`
</script>

<template>
  <TresCanvas window-size class="background">
    <TresPerspectiveCamera :position="[4, -5, 4]" :rotation="[0.7, 0.2, 0]" />
    <TresMesh>
      <TresPlaneGeometry :args="[50, 50]" />
      <TresShaderMaterial
        ref="material"
        :uniforms="uniforms"
        :vertex-shader="vertexShader"
        :fragment-shader="fragmentShader"
      />
    </TresMesh>
  </TresCanvas>
</template>

<style scoped>
.background {
  z-index: -99;
}
</style>
