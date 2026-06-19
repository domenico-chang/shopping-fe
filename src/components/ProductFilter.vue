<template>
  <q-card class="q-mb-md" flat bordered>
    <q-card-section>
      <div class="row q-col-gutter-sm items-center">
        <div class="col-12 col-md-3">
          <q-input
            :model-value="search"
            label="Buscar producto"
            outlined
            dense
            clearable
            @update:model-value="$emit('update:search', $event)"
          />
        </div>

        <div class="col-12 col-md-3">
          <q-select
            :model-value="categoryIds"
            :options="categoryOptions"
            label="Categorías"
            outlined
            dense
            multiple
            emit-value
            map-options
            @update:model-value="$emit('update:category-ids', $event)"
          />
        </div>

        <div class="col-12 col-md-2">
          <q-input
            :model-value="minPrice"
            type="number"
            label="Precio mínimo"
            outlined
            dense
            min="0"
            @update:model-value="$emit('update:min-price', Number($event) || 0)"
          />
        </div>

        <div class="col-12 col-md-2">
          <q-input
            :model-value="maxPrice"
            type="number"
            label="Precio máximo"
            outlined
            dense
            min="0"
            @update:model-value="$emit('update:max-price', Number($event) || 0)"
          />
        </div>
      </div>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  categories: {
    type: Array,
    default: () => [],
  },
  search: {
    type: String,
    default: '',
  },
  categoryIds: {
    type: Array,
    default: () => [],
  },
  minPrice: {
    type: Number,
    default: 0,
  },
  maxPrice: {
    type: Number,
    default: 1000,
  },
})

const categoryOptions = computed(() =>
  props.categories.map((category) => ({
    label: category.description,
    value: Number(category.id),
  })),
)
</script>
