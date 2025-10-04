<template>
  <div class="glass-card p-8 hover-lift group">
    <h3 class="text-2xl font-bold mb-6 gradient-text-purple text-center">
      {{ category.name }}
    </h3>
    
    <div class="grid grid-cols-2 gap-4">
      <div
        v-for="tech in category.technologies"
        :key="tech.name"
        class="flex items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300 group-hover:scale-105"
      >
        <div class="w-3 h-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple mr-3 flex-shrink-0"></div>
        <span :class="[tech.color, 'text-sm font-medium']">
          {{ tech.name }}
        </span>
      </div>
    </div>
    
    <div class="mt-6 pt-4 border-t border-white/10 text-center">
      <span class="text-xs text-text-muted">
        {{ category.technologies.length }} tecnologías
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TechCategory } from '~/types'

defineProps<{
  category: TechCategory
}>()
</script>
