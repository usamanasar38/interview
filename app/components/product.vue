<template>
  <article
    class="group flex flex-col relative gap-2 px-4 py-2 rounded-md border hover:border-blue-500 border-gray-300"
  >
    <NuxtImg :src="props.product.thumbnail" :alt="props.product.title" />
    <h2 class="text-lg font-semibold">
      <NuxtLink :to="`/product/${props.product.id}`" class="focus:outline-none">
        <span class="after:absolute after:inset-0" aria-hidden="true"></span>
        {{ props.product.title }}</NuxtLink
      >
    </h2>
    <p>{{ props.product.description }}</p>
    <p class="text-sm text-gray-500">
      Price: {{ props.product.price }} | Rating: {{ props.product.rating }}
    </p>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      fill="currentColor"
      viewBox="0 0 256 256"
      :class="{ 'text-red-500': isFavorite(props.product.id) }"
    >
      <path
        d="M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"
      ></path>
    </svg>
  </article>
</template>

<script setup lang="ts">
import { useFavoriteStore } from "@/composables/useFavorite";
const props = defineProps(["product"]);
const { isFavorite, toggleFavorite } = useFavoriteStore();
</script>
