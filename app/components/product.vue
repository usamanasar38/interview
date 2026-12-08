<template>
  <div class="flex flex-col gap-2 w-full px-4 py-2 rounded-md">
    <NuxtImg
      :src="props.product.thumbnail"
      :alt="props.product.title"
      width="400"
    />
    <h3><{{ props.product.title }}</h3>
    <p>{{ props.product.description }}</p>
    <p class="text-sm text-gray-500">
      Price: {{ props.product.price }} | Rating: {{ props.product.rating }}
    </p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps(["product"]);
</script>
