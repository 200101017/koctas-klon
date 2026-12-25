<script setup lang="ts">
const title = 'Koçtaş Export'
const description = 'Yurt dışına yapı ve ev ürünleri satışı için bilgi alın.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const image = { name: 'vitrin-p9', icon: '🌍', background: 'var(--color-primary-soft)' }
const isOpen = ref(false)
</script>

<template>
  <!-- Koçtaş'ta olduğu gibi bu sayfa İngilizcedir -->
  <div class="background" lang="en">
    <div class="container">
      <div class="cover">
        <div>
          <h1>Home improvement products from Türkiye, ready to ship wholesale!</h1>
          <button type="button" @click="isOpen = true">Fill out the form and contact us!</button>
        </div>
        <span><BaseImage :image="image" alt="Hand tools" priority /></span>
      </div>
      <section>
        <p>We supply business customers abroad with furniture, garden, paint and hardware products. Tell us which products you need and we will prepare an offer.</p>
        <p>Packaging, loading and export documents are planned together with you.</p>
        <p><b>Contact Us:</b> <span>export@example.com</span></p>
      </section>
    </div>
    <AppModal v-model="isOpen" title="Export"><ApplicationForm type="export" title="İhracat talebi gönderin" lang="tr" /></AppModal>
  </div>
</template>

<style scoped>
.background {
  padding-block: 8px 56px;
  background: var(--color-surface);
}

.cover {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  min-height: 356px;
  overflow: hidden;
  padding-inline: 72px 110px;
  border-radius: 14px;
  background: #3a3f45;
  color: #fff;
}

.cover > div {
  max-width: 460px;
}

h1 {
  font-size: 24px;
  line-height: 1.45;
}

button {
  margin-top: 26px;
  padding: 14px 26px;
  border-radius: 6px;
  background: #fff;
  color: var(--color-text-strong);
  font-weight: 700;
}

.cover > span {
  flex: none;
  width: 290px;
  height: 290px;
  overflow: hidden;
  border: 14px solid #fbe32d;
  border-radius: 50%;
}

section {
  display: grid;
  gap: 14px;
  margin-top: 56px;
  padding: 60px 40px;
  background: #fff;
  box-shadow: 0 2px 10px rgb(0 0 0 / 15%);
  font-size: 16px;
  line-height: 1.5;
}

section span {
  color: var(--color-primary);
}

@media (max-width: 767px) {
  .cover {
    flex-direction: column;
    padding: 28px 20px;
  }

  .cover > span {
    width: 180px;
    height: 180px;
  }

  section {
    margin-top: 24px;
    padding: 24px 20px;
  }
}
</style>
