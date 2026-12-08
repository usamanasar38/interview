<template>
  <main id="main" class="flex px-4 md:px-8 flex-col gap-4 md:gap-8">
    <div v-if="error">{{ error }}</div>
    <div v-else-if="status === 'pending'">Loading...</div>
    <div v-else class="flex flex-col gap-2 w-full px-4 py-2 rounded-md">
      <NuxtImg :src="data.thumbnail" :alt="data.title" width="400" />
      <h3>{{ data.title }}</h3>
      <p>{{ data.description }}</p>
      <p class="text-sm text-gray-500">
        Price: {{ data.price }} | Rating: {{ data.rating }}
      </p>
    </div>
  </main>
</template>

<script setup lang="ts">
import type { Product } from "@/types/products";
const route = useRoute();
const { data, status, pending, error, refresh } = await useAPI<Product>(
  () => `/products/${route.params.id}`,
);

if (error.value?.statusCode === 404 || !data.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Item Not Found",
    fatal: true, // Required to trigger the full-screen error page on client-side navigation
  });
}
</script>
