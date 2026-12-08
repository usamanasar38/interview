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
      <button @click.prevent="() => toggleFavorite(data.id)">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          fill="currentColor"
          viewBox="0 0 256 256"
          :class="{ 'fill-red-500': isFavorite(data.id) }"
        >
          <path
            d="M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"
          ></path>
        </svg>
        isFavorite({{ data.id }}): {{ isFavorite(data.id) }}
      </button>
    </div>
  </main>
</template>

<script setup lang="ts">
import type { Product } from "@/types/products";
import { useFavoriteStore } from "@/composables/useFavorite";

const route = useRoute();
const { data, status, pending, error, refresh } = await useAPI<Product>(
  () => `/products/${route.params.id}`,
);
const { isFavorite, toggleFavorite } = useFavoriteStore();

if (error.value?.statusCode === 404 || !data.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Item Not Found",
    fatal: true, // Required to trigger the full-screen error page on client-side navigation
  });
}
</script>
