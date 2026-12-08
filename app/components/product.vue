<template>
  <article
    class="group flex flex-col relative gap-2 w-full px-4 py-2 rounded-md border hover:border-blue-500 border-gray-300"
  >
    <NuxtImg :src="props.product.thumbnail" :alt="props.product.title" />
    <h3>
      <NuxtLink :to="`/product/${props.product.id}`" class="focus:outline-none">
        <span class="after:absolute after:inset-0" aria-hidden="true"></span>
        {{ props.product.title }}</NuxtLink
      >
    </h3>
    <p>{{ props.product.description }}</p>
  </article>
</template>

<script setup lang="ts">
const props = defineProps(["product"]);
</script>
