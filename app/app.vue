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
import { ref } from "vue";
import { useAPI } from "./composables/useApi";
import { Root } from "./types/products";
const searchQuery = ref("");
const { data, status, error, refresh, clear } = await useFetch<Root>(
  "https://dummyjson.com/products?limit=10",
  {
    query: {}
    onRequest({ request, options }) {
      // Set the request headers
      // note that this relies on ofetch >= 1.4.0 - you may need to refresh your lockfile
      options.headers.set("Authorization", "...");
    },
    onRequestError({ request, options, error }) {
      // Handle the request errors
    },
    onResponse({ request, response, options }) {
      // Process the response data
      // localStorage.setItem("token", response._data.token);
    },
    onResponseError({ request, response, options }) {
      // Handle the response errors
    },
  },
);
</script>
