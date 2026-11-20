<script setup lang="ts">
import { ref } from "vue";
const isHovered = ref(false);
</script>

<template>
  <RouterLink to="/" class="custom-link">
    <div class="logo-title" @mouseenter="isHovered = true" @mouseleave="isHovered = false">
      <img src="@/assets/icon.webp" alt="🎩" class="logo" />
      <div class="row">
        <div class="labels">
          <span class="primary">GN</span>
          <span class="separator">.</span>
          <span class="secondary">ANIMATES</span>
        </div>
        <span class="subtitle">GNON.TOP // 018</span>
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

.row {
  margin-top: 0.4rem;
  line-height: 11pt;
}

.subtitle {
  margin-left: 0.2rem;
  font-size: 9pt;
  color: var(--light-gray);
}

.labels {
  font-size: 16pt;
  font-weight: 900;
  font-family: "Oswald", sans-serif;

}


.primary {
  color: var(--light-green);
  font-style: oblique 8deg;
  font-size: 17pt;
  position: relative;
}

.separator {
  font-size: 14pt;
  font-weight: 500;
  font-style: oblique 10deg;
  color: var(--light-gray);
}


.secondary {}
</style>
