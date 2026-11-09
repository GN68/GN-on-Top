<!-- src/views/NotFoundView.vue -->
<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Icon } from '@iconify/vue'
</script>

<template>
  <div class="not-found">
    <div class="gn-section-box not-found-card">
      <div class="gn-section-head">
      </div>

      <h1 class="error-code">404</h1>
      <p class="error-sub">Looks like youre lost beyond the world, come back home when youre done</p>

      <RouterLink to="/" class="gn-btn">
        <span class="btn-title-row">
          <span>RETURN HOME</span>
          <Icon icon="material-symbols:arrow-forward" width="16" />
        </span>
        <span class="btn-subtag">/home</span>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  width: 100%;
  max-width: 36rem;
  margin: 0 auto;
  min-height: calc(100vh - var(--nav-height) - 4rem);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.not-found-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 1rem;
}

.error-code {
  font-family: var(--font-title);
  font-size: 14rem;
  font-weight: 700;
  line-height: 0.9;
  margin: 0.5rem 0 0 0;
  color: var(--text-accent);
  text-shadow: 0 0 2rem rgba(153, 230, 95, 0.4);
  letter-spacing: -0.04em;
  border-bottom: none;
}

.error-sub {
  font-size: 1.05rem;
  color: var(--text-secondary);
  margin: 0 0 0.5rem 0;
}
</style>
