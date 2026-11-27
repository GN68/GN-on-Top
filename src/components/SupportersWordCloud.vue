<script setup lang="ts">
import { computed } from 'vue';
import supportersRaw from '@/assets/supporters.csv?raw';

interface Supporter {
  name: string;
  total: number;
  color: string;
  weight: number;
}

const roster = computed<Supporter[]>(() => {
  const lines = supportersRaw.trim().split('\n');
  if (lines.length <= 1) return [];

  const rawList: { name: string; total: number }[] = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const parts = line.split(',');
    if (parts.length >= 2) {
      const name = parts[0].trim();
      const total = parseFloat(parts[1].trim());
      if (name && !isNaN(total)) {
        rawList.push({ name, total });
      }
    }
  }

  if (rawList.length === 0) return [];

  // Sort descending: highest contribution at the top
  rawList.sort((a, b) => b.total - a.total);

  const totals = rawList.map((s) => s.total);
  const min = Math.min(...totals);
  const max = Math.max(...totals);

  return rawList.map((s) => {
    // Continuous power-scaled curve so mid-tier values transition smoothly
    const normalized = max === min ? 1 : (s.total - min) / (max - min);
    const t = Math.pow(normalized, 0.55);

    // Interpolate from dark-gray rgb(75, 92, 108) to bright-green rgb(153, 230, 95)
    const r = Math.round(75 + t * (153 - 75));
    const g = Math.round(92 + t * (230 - 92));
    const b = Math.round(108 + t * (95 - 108));

    // Smooth font weight scaling from 400 to 700
    const weight = Math.round(400 + t * 300);

    return {
      name: s.name,
      total: s.total,
      color: `rgb(${r}, ${g}, ${b})`,
      weight,
    };
  });
});
</script>

<template>
  <div class="supporters-roster">
    <div
      v-for="supporter in roster"
      :key="supporter.name"
      class="roster-item"
      :style="{
        color: supporter.color,
        fontWeight: supporter.weight,
      }"
    >
      {{ supporter.name }}
    </div>
  </div>
</template>

<style scoped>
.supporters-roster {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.55rem 1.5rem;
  padding: 1.25rem 0.5rem 0.5rem;
  text-align: center;
}

.roster-item {
  font-family: var(--font-mono, monospace);
  font-size: 0.95rem;
  letter-spacing: 0.03em;
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.15s ease;
}

@media (max-width: 650px) {
  .supporters-roster {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.45rem 1rem;
  }

  .roster-item {
    font-size: 0.88rem;
  }
}
</style>
