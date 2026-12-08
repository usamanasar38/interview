<template>
  <div class="flex flex-col gap-2 w-full max-w-2xs">
    <img :src="props.product.thumbnail" :alt="props.product.title" />
    <h3>{{ props.product.title }}</h3>
    <p>{{ props.product.description }}</p>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from "vue";
const props = defineProps(["product"]);
</script>
