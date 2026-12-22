<script setup lang="ts">
import NavigationBar from './components/NavigationBar.vue';
import FooterBar from './components/FooterBar.vue';
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BackgroundTrees from './components/backgrounds/backgroundTrees.vue';
import { triggerPageEnter } from './utils/pageEnterAnimation';

const route = useRoute()
const currentBackground = computed(() => route.meta.background || BackgroundTrees)

function onPageEnter(el: Element) {
  triggerPageEnter(el)
}
</script>

<template>
  <NavigationBar />
  <main class="background">
    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in" appear @enter="onPageEnter">
        <component :is="Component" :key="route.path" />
      </Transition>
    </RouterView>
  </main>
  <Transition name="fade" mode="out-in" >
    <component :is="currentBackground" />
  </Transition>
  <FooterBar />
</template>

<style scoped>
main.background {
  flex: 1 0 auto;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.1s ease;
}

.fade-enter-from,
.fade-leave-to {

  opacity: 0;
}

</style>
