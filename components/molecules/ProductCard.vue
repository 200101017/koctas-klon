<script setup lang="ts">
import type { Product } from '~/types/catalog'

defineProps<{ product: Product; hideRating?: boolean; quickView?: boolean; buyable?: boolean }>()
const emit = defineEmits<{ quickView: [id: string]; add: [id: string] }>()
</script>

<template>
  <article class="card">
    <NuxtLink class="card__link" :to="`/urun/${product.id}`">
      <span class="card__media">
        <BaseBadge v-if="product.badge" class="card__badge" :label="product.badge" />
        <BaseImage :image="product.image" :alt="product.name" />
      </span>
      <slot />
      <span class="card__body">
        <span v-if="!hideRating" class="card__rating">
          <BaseRating :value="product.rating" />
          <b>{{ product.rating }}</b> ({{ product.reviewCount }})
        </span>
        <span class="card__name"><b>{{ product.brand }}</b> {{ product.name }}</span>
        <ProductPrice :price="product.price" :old-price="product.oldPrice" />
        <span v-if="product.freeShipping" class="card__shipping">Kargo Bedava</span>
      </span>
    </NuxtLink>
    <button v-if="quickView" class="card__quick" type="button" :aria-label="`${product.brand} ${product.name}: hızlı bakış`" @click="emit('quickView', product.id)">Hızlı Bakış</button>
    <button v-if="buyable && product.stock" class="card__add" type="button" :aria-label="`${product.brand} ${product.name}: sepete ekle`" @click="emit('add', product.id)">Sepete Ekle</button>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  width: var(--card-width, 188px);
  min-height: 390px;
  border: 1px solid #f1f1f1;
  background: #fff;
}

.card__link {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

/* Fareyle üzerine gelince veya klavyeyle ulaşınca görünür */
.card__quick {
  position: absolute;
  top: calc(var(--card-media-height, 186px) - 44px);
  right: 8px;
  left: 8px;
  min-height: 36px;
  border-radius: 4px;
  background: rgb(255 255 255 / 94%);
  box-shadow: 0 1px 6px rgb(0 0 0 / 20%);
  color: var(--color-text-strong);
  font-weight: 500;
  opacity: 0;
}

.card__add {
  position: absolute;
  right: 8px;
  bottom: 8px;
  left: 8px;
  min-height: 40px;
  border-radius: 4px;
  background: var(--color-primary);
  color: #fff;
  font-weight: 500;
  opacity: 0;
}

.card:hover .card__add,
.card__add:focus-visible,
.card:hover .card__quick,
.card__quick:focus-visible {
  opacity: 1;
}

/* Dokunmatik ekranda üzerine gelme yok; karta dokunmak ürün sayfasını açar */
@media (hover: none) {
  .card__add,
  .card__quick {
    display: none;
  }
}

.card:hover {
  border-color: var(--color-border);
  box-shadow: 0 2px 10px rgb(0 0 0 / 8%);
}

.card__media {
  position: relative;
  display: block;
  height: var(--card-media-height, 186px);
}

.card__badge {
  position: absolute;
  z-index: 1;
  top: 6px;
  left: 6px;
}

.card__body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 8px;
}

.card__rating {
  font-size: 12px;
}

.card__name {
  display: -webkit-box;
  min-height: 40px;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.card__shipping {
  color: var(--color-info);
  font-size: 12px;
}

@media (max-width: 767px) {
  .card {
    width: var(--card-width, 158px);
    min-height: 340px;
  }

  .card__media {
    height: var(--card-media-height, 150px);
  }
}
</style>
