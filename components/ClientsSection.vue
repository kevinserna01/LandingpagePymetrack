<template>
  <section id="clientes" class="py-24 px-4 bg-gradient-to-b from-transparent to-dark-surface/50">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-5xl font-bold mb-6 gradient-text animate-fade-in-up">
          Con Quienes Hemos Trabajado
        </h2>
        <p class="text-xl text-text-muted max-w-3xl mx-auto animate-fade-in-up" style="animation-delay: 0.3s">
          Empresas que confían en nosotros para transformar su tecnología
        </p>
      </div>
      
      <!-- Grid de clientes -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-16">
        <div 
          v-for="(client, index) in clients" 
          :key="client.id"
          class="glass-card p-6 flex items-center justify-center hover-lift group animate-fade-in-up"
          :style="{ animationDelay: `${0.1 * index}s` }"
        >
          <div class="text-center">
             <div class="w-16 h-16 bg-gradient-to-br from-robot-blue/20 to-robot-purple/20 rounded-full flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
               <span class="text-2xl font-bold gradient-text">{{ client.name.charAt(0) }}</span>
             </div>
            <h3 class="font-semibold text-text-primary">{{ client.name }}</h3>
          </div>
        </div>
      </div>
      
      <!-- Testimonios -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <TestimonialCard
          v-for="(testimonial, index) in testimonials"
          :key="testimonial.id"
          :testimonial="testimonial"
          :style="{ animationDelay: `${0.1 * index}s` }"
          class="animate-fade-in-up"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Client, Testimonial } from '~/types'

const clients: Client[] = [
  { id: 1, name: 'TechCorp' },
  { id: 2, name: 'InnovateLab' },
  { id: 3, name: 'DataFlow' },
  { id: 4, name: 'CloudSync' },
  { id: 5, name: 'AutoSoft' },
  { id: 6, name: 'NextGen' },
  { id: 7, name: 'FutureTech' },
  { id: 8, name: 'SmartBiz' }
]

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'María González',
    position: 'CTO, TechCorp',
    content: 'La automatización con n8n que implementaron revolucionó nuestros procesos. Increíble trabajo.',
    rating: 5
  },
  {
    id: 2,
    name: 'Carlos Ruiz',
    position: 'CEO, InnovateLab',
    content: 'Desarrollo de software excepcional. Su equipo entendió perfectamente nuestras necesidades.',
    rating: 5
  },
  {
    id: 3,
    name: 'Ana Martínez',
    position: 'Directora de IT, DataFlow',
    content: 'Arquitectura de datos robusta y escalable. Nuestro rendimiento mejoró un 300%.',
    rating: 5
  }
]
</script>

<style scoped>
/* Clientes section - sin spline */
</style>
