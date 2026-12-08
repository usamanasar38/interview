<template>
  <main id="main" class="flex flex-col gap-4 md:gap-8">
    <input type="text" placeholder="Search" v-model="searchQuery" />

    <div v-if="error">{{ error }}</div>
    <div v-else-if="status === 'pending'">Loading...</div>
    <div v-else>
      <div v-if="data.products.length === 0">no products found</div>
      <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Product
          v-for="product in data.products"
          :key="product.id"
          :product="product"
        />
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import type { Root } from "@/types/products";
const searchQuery = ref("");
const { data } = await useAPI<Root>("/products?limit=10", {
  query: {},
});
</script>
