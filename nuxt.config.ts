// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/ui',
    '@nuxtjs/seo',
    '@pinia/nuxt',
    'nuxt-toast',
    'pinia-plugin-persistedstate'
  ],
  
  runtimeConfig: {
    public: {
      POKEAPI_URL: process.env.POKEAPI_URL,
    },
  },
})