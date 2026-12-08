<template>
  <main id="main" class="flex px-4 md:px-8 flex-col gap-4 md:gap-8">
    <div v-if="error">{{ error }}</div>
    <div v-else-if="status === 'pending'">Loading...</div>
    <Product v-else :product="data" />
  </main>
</template>

<script setup lang="ts">
import type { Product } from "@/types/products";
const route = useRoute();
const { data, status, pending, error, refresh } = await useAPI<Product>(
  () => `/products/${route.params.id}`,
);
</script>
