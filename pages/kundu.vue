<script setup lang="ts">
import { kunduTopics } from '~/config/kundu'

// Koçtaş'ta olduğu gibi kendi başına bir sayfadır; sitenin üst ve alt menüsü görünmez
definePageMeta({ layout: false })

const title = 'Kundu'
const description = 'Dekorasyon, tadilat, tamir ve bitki bakımı sorularınızı Kundu’ya sorun.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description })

const face = findImage('kundu')
const { chats, activeId, activeChat, activeTopic, load, start } = useKunduChats()
onMounted(load)
</script>

<template>
  <div class="kundu">
    <aside>
      <button class="brand" type="button" @click="activeId = null"><img :src="face" alt=""> KUNDU</button>
      <div class="history">
        <button class="new" type="button" @click="activeId = null"><BaseIcon name="edit" :size="20" /> Yeni Sohbet</button>
        <h2>Sohbetlerin</h2>
        <p v-if="!chats.length">Henüz sohbet yok</p>
        <ul v-else>
          <li v-for="chat in chats" :key="chat.id">
            <button type="button" :aria-current="chat.id === activeId" @click="activeId = chat.id">{{ chat.title }}</button>
          </li>
        </ul>
      </div>
      <small>Yanıtlar önceden hazırlanmıştır</small>
    </aside>

    <main id="icerik" tabindex="-1">
      <NuxtLink class="back" to="/">
        <BaseLogo variant="house" />
        <span><BaseLogo class="back__logo" /> sitesine devam et</span>
        <BaseIcon name="arrow-right" />
      </NuxtLink>

      <KunduChat v-if="activeChat && activeTopic" :key="activeChat.id" :chat="activeChat" :topic="activeTopic" />
      <section v-else class="start">
        <img :src="face" alt="Kundu karakteri">
        <h1>Nereden başlayalım?</h1>
        <div class="topics">
          <button v-for="topic in kunduTopics" :key="topic.title" type="button" @click="start(topic)">
            <span :style="{ background: topic.background, color: topic.color }"><BaseIcon :name="topic.icon" :size="26" /></span>
            <b :style="{ color: topic.color }">{{ topic.title }}</b>
            {{ topic.text }}
          </button>
        </div>
      </section>
    </main>
    <ToastContainer />
  </div>
</template>

<style scoped>
.kundu {
  display: grid;
  grid-template-columns: 258px minmax(0, 1fr);
  height: 100dvh;
  color: #334155;
}

aside {
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-right: 1px solid #dfe5ec;
  background: #f8fafc;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 24px 20px;
  border-bottom: 1px solid #dfe5ec;
  color: #ee4d1b;
  font-size: 16px;
  font-weight: 700;
}

.brand img {
  width: 34px;
  height: 34px;
  padding: 4px;
  border-radius: 8px;
  background: #fde6db;
}

.history {
  flex: 1;
  min-height: 0;
  padding: 32px 16px 16px;
  overflow-y: auto;
}

.new {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #dfe5ec;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 1px 3px rgb(0 0 0 / 12%);
  color: #0f172a;
  font-weight: 700;
}

.new svg {
  color: #ee4d1b;
}

h2 {
  margin-block: 42px 20px;
  padding-left: 6px;
  color: #94a3b8;
  font-size: 13px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.history p {
  padding-left: 6px;
  color: #94a3b8;
  font-style: italic;
}

li button {
  width: 100%;
  padding: 10px 12px;
  overflow: hidden;
  border-radius: 8px;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
}

li button:hover,
li button[aria-current='true'] {
  background: #e9eef4;
}

small {
  padding: 18px;
  border-top: 1px solid #dfe5ec;
  color: #7b8794;
  text-align: center;
}

main {
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow-y: auto;
}

.back {
  display: flex;
  align-items: center;
  align-self: flex-end;
  gap: 18px;
  padding: 14px 22px;
  color: #1d1d1b;
  font-size: 12px;
}

.back > :first-child {
  margin-right: 18px;
}

.back > span {
  display: grid;
}

.back__logo {
  font-size: 13px;
}

.back__logo :deep(svg) {
  width: 13px;
  height: 14px;
}

.back__logo :deep(.logo__year) {
  display: none;
}

.start {
  display: grid;
  justify-items: center;
  width: 100%;
  max-width: 1000px;
  margin: auto;
  padding: 24px 32px 90px;
}

.start > img {
  width: 58px;
  height: 58px;
}

h1 {
  margin-block: 22px 50px;
  color: #0f172a;
  font-size: 36px;
  font-weight: 500;
  text-align: center;
}

.topics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
}

.topics button {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 174px;
  padding: 16px;
  border: 1px solid #dfe5ec;
  border-radius: 16px;
  background: #fff;
  font-size: 13px;
  text-align: left;
}

.topics button:hover {
  border-color: #b9c4d0;
  box-shadow: 0 4px 14px rgb(15 23 42 / 8%);
}

.topics span {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
}

.topics b {
  margin-block: 14px 8px;
  font-size: 17px;
}

@media (max-width: 1023px) {
  .topics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .kundu {
    grid-template-rows: auto minmax(0, 1fr);
    grid-template-columns: minmax(0, 1fr);
  }

  aside {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #dfe5ec;
  }

  .brand {
    padding: 12px 16px;
    border: 0;
  }

  .history {
    flex: none;
    padding: 8px 16px;
  }

  .history > :not(.new),
  small {
    display: none;
  }

  h1 {
    margin-block: 16px 24px;
    font-size: 26px;
  }

  .start {
    padding-inline: 16px;
  }
}
</style>
