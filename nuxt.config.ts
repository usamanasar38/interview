import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@pinia/nuxt", "@nuxt/image", "@vueuse/nuxt/module"],
  compatibilityDate: "2025-07-15",
  css: ["@/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  image: {
    domains: ["cdn.dummyjson.com"],
  },
  devtools: { enabled: true },
});
