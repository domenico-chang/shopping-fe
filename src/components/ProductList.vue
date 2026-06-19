<template>
  <div class="row q-col-gutter-md">
    <div v-for="product in products" :key="product.id" class="col-12 col-sm-6 col-md-4">
      <ProductItem :product="product" :category-label="product.categoryLabel" />
    </div>
  </div>
</template>

<script setup>
import ProductItem from '@/components/ProductItem.vue'

defineProps({
  products: {
    type: Array,
    default: () => [],
  },
})
</script>
