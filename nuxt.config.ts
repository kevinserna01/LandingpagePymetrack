// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  // Módulos esenciales
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/color-mode',
    '@vueuse/nuxt'
  ],
  
  // Configuración de CSS
  css: ['~/assets/css/main.css'],
  
  // Configuración de directorios
  srcDir: './',
  
  // Configuración de PostCSS
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  
  // Configuración de TailwindCSS
  tailwindcss: {
    configPath: '~/tailwind.config.js'
  },
  
  // Configuración de color mode
  colorMode: {
    classSuffix: ''
  },
  
  // Configuración experimental
  experimental: {
    viewTransition: true
  },
  
  // Configuración de TypeScript
  typescript: {
    strict: true,
    typeCheck: false
  },
  
  // Configuración de Vite para optimización
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/scss/variables" as *;'
        }
      }
    }
  },
  
  // Configuración de Nitro
  nitro: {
    compressPublicAssets: true
  }
})
