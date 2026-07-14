<script setup lang="ts">
interface Product {
  id: number
  name: string
}

defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  delete: [id: number]
}>()
</script>

<template>
  <UCard class="mb-3">
    <div class="flex justify-between items-center">
      <span>{{ product.name }}</span>

      <UButton
        color="error"
        @click="emit('delete', product.id)"
      >
        Видалити
      </UButton>
    </div>
  </UCard>
</template>