<template>
  <span class="logo">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="var(--color-primary)" d="M12 2 2 11h2v10h16V11h2z" />
      <path fill="#fff" d="M10 14h4v7h-4z" />
    </svg>
    koctas.com.tr
  </span>
</template>

<style scoped>
.logo {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--color-text-strong);
  white-space: nowrap;
}

svg {
  width: 22px;
  height: 22px;
}
</style>
