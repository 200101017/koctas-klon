<script setup lang="ts">
const route = useRoute()
const term = ref(typeof route.query.q === 'string' ? route.query.q : '')

const search = () => navigateTo({ path: '/blog', query: term.value.trim() ? { q: term.value.trim() } : {} })
</script>

<template>
  <div class="blog-header">
    <div>
      <NuxtLink to="/blog"><BaseIcon name="home" :size="30" /> <span>YAŞAYAN<b>EVLER <i>Blog</i></b></span></NuxtLink>
      <p>Evinize ilham veren fikirler ve kolay uygulanan rehberler</p>
    </div>
    <form role="search" @submit.prevent="search">
      <BaseIcon name="search" :size="18" />
      <input v-model="term" type="search" aria-label="Blogda ara" placeholder="Blog ara...">
    </form>
  </div>
</template>

<style scoped>
.blog-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding-block: 28px 22px;
}

a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--color-primary);
  font-weight: 700;
  line-height: 1.05;
}

b {
  display: block;
  font-size: 20px;
}

i {
  color: #5b21b6;
}

p {
  margin-top: 12px;
  font-size: 15px;
}

form {
  display: flex;
  align-items: center;
  gap: 12px;
  width: min(440px, 100%);
  height: 52px;
  padding-inline: 20px;
  border: 1px solid var(--color-border);
  border-radius: 26px;
  background: var(--color-surface);
}

form:focus-within {
  border-color: var(--color-primary);
}

input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: none;
}
</style>
