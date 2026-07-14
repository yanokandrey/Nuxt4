<script setup lang="ts">
const {
  products,
  load,
  addProduct,
  removeProduct
} = useProducts()

const name = ref('')

onMounted(() => {
  load()
})

const create = () => {
  addProduct(name.value)
  name.value = ''
}
</script>

<template>
  <UContainer class="py-8 max-w-xl">
    <h1 class="text-2xl font-bold mb-6">
      Список продуктів
    </h1>

    <div class="flex gap-3 mb-6">
      <UInput
        v-model="name"
        placeholder="Назва продукту"
        class="flex-1"
        @keyup.enter="create"
      />

      <UButton @click="create">
  Додати
</UButton>
    </div>

    <div v-if="products.length">
      <ProductItem
        v-for="product in products"
        :key="product.id"
        :product="product"
        @delete="removeProduct"
      />
    </div>

    <p
      v-else
      class="text-gray-500"
    >
      Список продуктів порожній.
    </p>
  </UContainer>
</template>