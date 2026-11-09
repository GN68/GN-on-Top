<script setup lang="ts">
import { ref } from "vue";
const isHovered = ref(false);
</script>

<template>
  <RouterLink to="/" class="custom-link">
    <div class="logo-title" @mouseenter="isHovered = true" @mouseleave="isHovered = false">
      <img src="@/assets/icon.webp" alt="🎩" class="logo" />
      <div class="labels">
        <span class="primary">GN</span>
      <span class="secondary">ANIMATES</span>
      </div>
    </div>
  </RouterLink>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@200..700&display=swap');

.logo-title {
  gap: 0.1rem;
  position: relative;
  width: fit-content;
  justify-content: baseline;
  display: flex;
  flex-direction: row;
  align-items: center;
  user-select: none;
}

.custom-link {
  text-decoration: none;
  color: inherit;
}

.logo {
  padding-top: 0.25rem;
  padding-left: 0.5rem;
  height: 2rem;
  width: 2rem;
  margin: 0;
  padding: 0;
}

.labels {
  font-size: 20pt;
  font-family: "Oswald", sans-serif;
  word-spacing: -0.8rem;
}

.primary {
  color: var(--light-green);
}
.secondary {
  
}

</style>
