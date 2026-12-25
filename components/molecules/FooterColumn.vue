<script setup lang="ts">
import type { NavGroup } from '~/types/navigation'

defineProps<{ group: NavGroup }>()
const isOpen = ref(false)
</script>

<template>
  <div class="column" :class="{ 'column--open': isOpen }">
    <button type="button" :aria-expanded="isOpen" @click="isOpen = !isOpen">
      {{ group.title }} <BaseIcon class="column__icon" name="chevron-down" :size="16" />
    </button>
    <ul>
      <li v-for="link in group.links" :key="link.label">
        <NuxtLink :to="link.to" :class="{ bold: link.bold }">{{ link.label }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
button {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 12px;
  font-size: 16px;
  font-weight: 500;
  text-align: left;
}

li {
  padding-block: 4px;
}

.bold {
  font-weight: 700;
}

.column__icon {
  display: none;
}

@media (max-width: 1023px) {
  .column {
    border-bottom: 1px solid var(--color-border);
  }

  .column__icon {
    display: block;
  }

  ul {
    display: none;
    padding-bottom: 12px;
  }

  .column--open ul {
    display: block;
  }
}
</style>
