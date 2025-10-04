<template>
  <div class="glass-card p-8 hover-lift group">
    <div class="flex items-center mb-6">
      <div class="p-4 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 group-hover:scale-110 transition-transform duration-300">
        <component :is="service.icon" class="w-8 h-8 text-neon-blue" />
      </div>
      <h3 class="text-2xl font-bold ml-4 gradient-text-blue">
        {{ service.title }}
      </h3>
    </div>
    
    <p class="text-text-secondary mb-6 leading-relaxed">
      {{ service.description }}
    </p>
    
    <ul class="space-y-3">
      <li 
        v-for="feature in service.features" 
        :key="feature"
        class="flex items-center text-sm text-text-muted"
      >
        <div class="w-2 h-2 bg-neon-cyan rounded-full mr-3 flex-shrink-0"></div>
        {{ feature }}
      </li>
    </ul>
    
    <div class="mt-8 pt-6 border-t border-white/10">
      <button class="w-full btn-secondary text-sm py-3">
        Más Información
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Service } from '~/types'

defineProps<{
  service: Service
}>()
</script>
