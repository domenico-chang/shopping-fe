<template>
  <q-page class="q-pa-md bg-grey-1">
    <div class="row items-center justify-between q-mb-md">
      <div>
        <div class="text-h5 text-weight-bold">Productos</div>
        <div class="text-subtitle2 text-grey-7">Explora nuestro catálogo</div>
      </div>
      <q-btn color="primary" icon="refresh" label="Actualizar" @click="loadProducts" />
    </div>

    <ProductFilter
      :categories="categories"
      :search="filters.search"
      :category-ids="filters.categoryIds"
      :min-price="filters.minPrice"
      :max-price="filters.maxPrice"
      @update:search="filters.search = $event"
      @update:category-ids="filters.categoryIds = $event"
      @update:min-price="filters.minPrice = $event"
      @update:max-price="filters.maxPrice = $event"
    />

    <q-inner-loading :showing="loading">
      <q-spinner-gears size="50px" color="primary" />
    </q-inner-loading>

    <ProductList v-if="!loading" :products="filteredProducts" />
  </q-page>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useAuthStore } from '@/stores/auth'
import ProductFilter from '@/components/ProductFilter.vue'
import ProductList from '@/components/ProductList.vue'

const router = useRouter()
const $q = useQuasar()
const authStore = useAuthStore()

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5072'

const products = ref([])
const categories = ref([])
const loading = ref(false)

const filters = reactive({
  search: '',
  categoryIds: [],
  minPrice: 0,
  maxPrice: 1000,
})

const normalizeCategory = (category) => ({
  id: Number(category?.id ?? category?.Id ?? 0),
  description: category?.description ?? category?.Description ?? 'Sin categoría',
})

const normalizeProduct = (product) => ({
  ...product,
  id: product?.id ?? product?.Id,
  description: product?.description ?? product?.Description ?? '',
  imageUrl: product?.imageUrl ?? product?.ImageUrl ?? '',
  stock: Number(product?.stock ?? product?.Stock ?? 0),
  price: Number(product?.price ?? product?.Price ?? 0),
  categoryId: Number(
    product?.categoryId ??
      product?.CategoryId ??
      product?.category?.id ??
      product?.category?.Id ??
      product?.Category?.id ??
      product?.Category?.Id ??
      product?.categoryID ??
      product?.CategoryID ??
      product?.categoriaId ??
      product?.CategoriaId ??
      0,
  ),
})

const resolveCategoryName = (product) => {
  const productCategoryId = Number(product.categoryId ?? product.CategoryId ?? 0)
  const category = categories.value.find(
    (item) => Number(item?.id ?? item?.Id ?? 0) === productCategoryId,
  )

  return category?.description || category?.Description || 'Sin categoría'
}

const filteredProducts = computed(() => {
  const term = filters.search.trim().toLowerCase()

  return products.value.filter((product) => {
    const matchesName = !term || product.description?.toLowerCase().includes(term)
    const productCategoryId = Number(product.categoryId ?? 0)
    const selectedCategoryIds = (filters.categoryIds || []).map((id) => Number(id))
    const matchesCategory =
      selectedCategoryIds.length === 0 || selectedCategoryIds.includes(productCategoryId)
    const matchesPrice =
      Number(product.price) >= Number(filters.minPrice) &&
      Number(product.price) <= Number(filters.maxPrice)

    return matchesName && matchesCategory && matchesPrice
  })
})

async function fetchJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(authStore.token ? { Authorization: `Bearer ${authStore.token}` } : {}),
      ...(options.headers || {}),
    },
  })

  if (!response.ok) {
    throw new Error('No se pudo obtener la información')
  }

  return response.json()
}

async function loadCategories() {
  try {
    const data = await fetchJson(`${apiBaseUrl}/api/Category`)
    categories.value = Array.isArray(data) ? data.map(normalizeCategory) : []
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: error.message || 'No se pudieron cargar las categorías',
      position: 'top-right',
    })
  }
}

async function loadProducts() {
  loading.value = true

  try {
    const listData = await fetchJson(`${apiBaseUrl}/api/Product`)
    const baseProducts = Array.isArray(listData)
      ? listData.map((item) => normalizeProduct(item))
      : []

    products.value = baseProducts.map((product) => ({
      ...product,
      categoryLabel: resolveCategoryName(product),
    }))
  } catch (error) {
    $q.notify({
      type: 'negative',
      message: error.message || 'No se pudieron cargar los productos',
      position: 'top-right',
    })
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  if (!authStore.token) {
    router.push('/signin')
    return
  }

  await loadCategories()
  await loadProducts()
})
</script>
