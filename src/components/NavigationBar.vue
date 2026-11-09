<!-- src/components/NavBar.vue -->
<template>
  <div class="navigation-bar">
    <audio ref="audio" :src="musicFile" loop />
    <ContentPanel class="separator">
      <LogoGN />
      <div class="nav-links">
        <RouterLink to="/" class="link">Home</RouterLink>
        <RouterLink to="/about" class="link">About</RouterLink>
        <RouterLink to="/archives" class="link">Archives</RouterLink>
      </div>
    </ContentPanel>
  </div>
  <div class="navigation-bar-margin"></div>
</template>

<script setup lang="ts">
// import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import LogoGN from './LogoGN.vue';
import ContentPanel from './ContentPanel.vue';
import musicFile from '@/assets/Port Elpis OST - Loop.ogg'

import { ref } from 'vue'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const audio: any = ref(null)
const isPlaying = ref(false)

function toggleMusic() {
  if (isPlaying.value) {
    audio.value.pause()
    isPlaying.value = false
  } else {
    audio.value.play()
    isPlaying.value = true
  }
}


</script>


<style scoped>


.separator {
padding-left: 1rem;
padding-right: 2rem;
  justify-content: space-between;
}

.nav-links {
  width: fit-content;
  margin-left: 1rem;
  transform:skewX(-10deg);
  height: calc(100% - 0.5rem);
  border-radius: 0.5rem !important;
  background: rgba(12, 15, 20, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.navigation-bar-margin {
  height: var(--nav-height);
}

.navigation-bar {
  position: fixed;
  top: 0;
  width: 100vw;
  height: var(--nav-height);

  display: flex;
  align-items: center;
  
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  z-index: 100;
  background-color: rgba(12, 15, 20, 0.85);
  backdrop-filter: blur(8px);
}


div.content {
  margin-top: var(--nav-height);
}

button,.link {
  box-sizing: border-box;
  position: relative;
  color: var(--clr-text);
  padding-left: 1rem;
  padding-right: 1rem;
  min-width: 6rem;
  background-color: transparent;
  justify-content: center;
  height: 100%;
  display: flex;
  align-items: center;
  font-weight: 900;
}

.link.router-link-active {
  border-radius: 0.5rem;
  background-image: linear-gradient(var(--green), var(--light-green));
  color: black;
  animation: buttonPress 0.1s;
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
</style>
