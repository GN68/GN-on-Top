<!-- src/views/NotFoundView.vue -->
<template>
  <div class="not-found">
    <h1>404</h1>
    <span>Looks like youre lost beyond the world</span>
    <a href="/"><button>Return Home</button></a>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>

h1 {
  font-size: 10rem;
  font-family:Arial, Helvetica, sans-serif;
}

.not-found {
  width: fit-content;
  margin: 0 auto;
  height: calc(100vh - var(--nav-height));
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  text-align: center;
}

.not-found {
  width: min(100vw, calc(100vh - var(--nav-height)));
}

</style>
