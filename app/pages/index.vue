<template>
  <main id="main" class="flex px-4 md:px-8 flex-col gap-4 md:gap-8">
    <input type="text" placeholder="Search" v-model="searchQuery" />

    <div v-if="error">{{ error }}</div>
    <div v-else-if="status === 'pending'">Loading...</div>
    <div v-else>
      <div v-if="data.products.length === 0">no products found</div>
      <div
        v-else
        class="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4"
      >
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
import { refDebounced } from "@vueuse/core";
import type { Root } from "@/types/products";
const searchQuery = ref("");
const searchQueryDebounced = refDebounced(searchQuery, 500);
const { data, status, pending, error, refresh } = await useAPI<Root>(
  () =>
    searchQueryDebounced.value.length > 3
      ? `/products/search`
      : "/products?limit=10",
  {
    query: { q: searchQueryDebounced },
  },
);
</script>
