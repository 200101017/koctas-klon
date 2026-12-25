<template>
  <span class="skeleton" aria-hidden="true" />
</template>

<style scoped>
.skeleton {
  display: block;
  border-radius: 4px;
  background: #ececec;
  animation: pulse 1.2s ease-in-out infinite alternate;
}

@keyframes pulse {
  to {
    opacity: 0.5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton {
    animation: none;
  }
}
</style>
