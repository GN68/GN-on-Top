<template>
  <SmartLink :to="to" class="btn-smart-link">
    <div class="app-icon-link">
      <Icon :icon="icon" width="26" class="btn-icon" />
      <div class="btn-text">
        <span class="btn-title">{{ parsedTitle }}</span>
        <span v-if="parsedDesc" class="btn-desc">{{ parsedDesc }}</span>
      </div>
    </div>
  </SmartLink>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import SmartLink from '../utils/SmartLink.vue'

const props = defineProps<{
  icon: string
  title: string
  desc?: string
  to: string
}>()

const parsedTitle = computed(() => {
  if (props.desc !== undefined) return props.title.trim()
  if (props.title.includes('|')) {
    return props.title.split('|')[0].trim()
  }
  return props.title.trim()
})

const parsedDesc = computed(() => {
  if (props.desc !== undefined) return props.desc.trim()
  if (props.title.includes('|')) {
    return props.title.split('|').slice(1).join('|').trim()
  }
  return ''
})
</script>

<style scoped>
.btn-smart-link {
  text-decoration: none;
  color: var(--lighter-blue-gray);
  display: block;
}

.app-icon-link {
  display: flex;
  position: relative;
  flex-direction: row;
  align-items: center;
  min-height: 2.75rem;
  gap: 0.75rem;
  margin: 0.5rem 0;
  padding: 0.4rem 0.75rem;
  line-height: 1.2rem;
  font-family: 'Inter', 'Google Sans', sans-serif;
  color: var(--lighter-blue-gray);

  transition: background-color 0.05s linear;

  border-radius: 2px;
  background-color: var(--bg-btn, rgba(12, 15, 20, 0.85));
}

.btn-icon {
  flex-shrink: 0;
  color: var(--lighter-blue-gray);
}

.btn-text {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.btn-title {
  font-weight: 700;
  font-size: 0.98rem;
  color: var(--lighter-blue-gray);
}

.btn-desc {
  font-weight: 400;
  font-size: 0.82rem;
  color: var(--light-blue-gray);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.app-icon-link:hover {
  transition: background-color 0.1s linear;
  color: black;
  background-image: linear-gradient(to bottom, var(--light-green), var(--green));
}

.app-icon-link:hover .btn-icon,
.app-icon-link:hover .btn-title {
  color: #000000;
}

.app-icon-link:hover .btn-desc {
  color: rgba(0, 0, 0, 0.75);
}

.app-icon-link::after {
  --clr-outline: var(--light-green);
  --corner-size: 8px;

  position: absolute;
  content: '';
  inset: 0;
  border-image-slice: 8px;
  background:
    linear-gradient(to right, var(--clr-outline) 1px, transparent 1px) 0 0,
    linear-gradient(to bottom, var(--clr-outline) 1px, transparent 1px) 0 0,
    linear-gradient(to left, var(--clr-outline) 1px, transparent 1px) 100% 0,
    linear-gradient(to bottom, var(--clr-outline) 1px, transparent 1px) 100% 0,
    linear-gradient(to right, var(--clr-outline) 1px, transparent 1px) 0 100%,
    linear-gradient(to top, var(--clr-outline) 1px, transparent 1px) 0 100%,
    linear-gradient(to left, var(--clr-outline) 1px, transparent 1px) 100% 100%,
    linear-gradient(to top, var(--clr-outline) 1px, transparent 1px) 100% 100%;

  background-repeat: no-repeat;
  background-size: var(--corner-size) var(--corner-size);
  transition: all 0.05s ease-in-out;

  border: 1px solid rgba(255, 255, 255, 0.158);
}

.app-icon-link:hover::after {
  --clr-outline: white;
  position: absolute;
  content: '';
  inset: -4px;
  border-image-slice: 8px;
  background:
    linear-gradient(to right, var(--clr-outline) 1px, transparent 1px) 0 0,
    linear-gradient(to bottom, var(--clr-outline) 1px, transparent 1px) 0 0,
    linear-gradient(to left, var(--clr-outline) 1px, transparent 1px) 100% 0,
    linear-gradient(to bottom, var(--clr-outline) 1px, transparent 1px) 100% 0,
    linear-gradient(to right, var(--clr-outline) 1px, transparent 1px) 0 100%,
    linear-gradient(to top, var(--clr-outline) 1px, transparent 1px) 0 100%,
    linear-gradient(to left, var(--clr-outline) 1px, transparent 1px) 100% 100%,
    linear-gradient(to top, var(--clr-outline) 1px, transparent 1px) 100% 100%;

  background-repeat: no-repeat;
  background-size: var(--corner-size) var(--corner-size);
  transition: all 0.05s ease-in-out;
}
</style>
