<template>
  <q-card flat bordered class="product-card">
    <q-img :src="resolvedImage" :ratio="1" class="product-image" />

    <q-card-section>
      <div class="text-subtitle1 text-weight-bold ellipsis">{{ product.description }}</div>
      <div class="text-caption text-grey-7">{{ categoryLabel }}</div>
      <div class="text-h6 text-primary q-mt-sm">S/. {{ product.price.toFixed(2) }}</div>
    </q-card-section>

    <q-card-section class="q-pt-none">
      <div class="row items-center justify-between">
        <span class="text-caption">Stock: {{ product.stock }}</span>
        <q-btn color="primary" label="Agregar" dense />
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  categoryLabel: {
    type: String,
    default: 'Sin categoría',
  },
})

const resolvedImage = computed(() => {
  return props.product.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'
})
</script>

<style scoped>
.product-card {
  height: 100%;
}

.product-image {
  height: 220px;
  object-fit: cover;
}

.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
