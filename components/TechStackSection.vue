<template>
  <section id="tecnologias" class="py-24 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-5xl font-bold mb-6 gradient-text animate-fade-in-up">
          Tecnologías que Dominamos
        </h2>
        <p class="text-xl text-text-muted max-w-3xl mx-auto animate-fade-in-up" style="animation-delay: 0.3s">
          Stack tecnológico moderno para crear soluciones de vanguardia
        </p>
      </div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <TechCategory
          v-for="(category, index) in techCategories"
          :key="category.name"
          :category="category"
          :style="{ animationDelay: `${0.1 * index}s` }"
          class="animate-fade-in-up"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { TechCategory } from '~/types'

const techCategories: TechCategory[] = [
  {
    name: 'Frontend',
    technologies: [
      { name: 'Vue.js', color: 'text-green-400' },
      { name: 'React', color: 'text-blue-400' },
      { name: 'TypeScript', color: 'text-blue-600' },
      { name: 'TailwindCSS', color: 'text-cyan-400' },
      { name: 'Nuxt.js', color: 'text-green-300' }
    ]
  },
  {
    name: 'Backend',
    technologies: [
      { name: 'Node.js', color: 'text-green-500' },
      { name: 'Python', color: 'text-yellow-400' },
      { name: 'PostgreSQL', color: 'text-blue-500' },
      { name: 'MongoDB', color: 'text-green-600' },
      { name: 'Redis', color: 'text-red-500' }
    ]
  },
  {
    name: 'Automatización',
    technologies: [
      { name: 'n8n', color: 'text-purple-400' },
      { name: 'Zapier', color: 'text-orange-400' },
      { name: 'Webhooks', color: 'text-pink-400' },
      { name: 'APIs REST', color: 'text-cyan-300' },
      { name: 'GraphQL', color: 'text-pink-500' }
    ]
  },
  {
    name: 'Cloud & DevOps',
    technologies: [
      { name: 'AWS', color: 'text-orange-500' },
      { name: 'Docker', color: 'text-blue-400' },
      { name: 'Kubernetes', color: 'text-blue-600' },
      { name: 'GitHub Actions', color: 'text-gray-400' },
      { name: 'Terraform', color: 'text-purple-600' }
    ]
  },
  {
    name: 'Móvil',
    technologies: [
      { name: 'React Native', color: 'text-blue-500' },
      { name: 'Flutter', color: 'text-cyan-500' },
      { name: 'Expo', color: 'text-gray-300' },
      { name: 'PWA', color: 'text-purple-500' },
      { name: 'Ionic', color: 'text-blue-400' }
    ]
  },
  {
    name: 'Herramientas',
    technologies: [
      { name: 'Git', color: 'text-orange-600' },
      { name: 'Figma', color: 'text-pink-400' },
      { name: 'VS Code', color: 'text-blue-500' },
      { name: 'Postman', color: 'text-orange-500' },
      { name: 'Jest', color: 'text-red-500' }
    ]
  }
]
</script>

<style scoped>
/* Tecnologías section - sin spline */
</style>
