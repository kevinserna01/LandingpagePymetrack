<template>
  <div class="glass-card p-8 hover-lift">
    <div class="flex items-center mb-6">
      <div class="w-12 h-12 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-full flex items-center justify-center mr-4">
        <span class="text-xl font-bold gradient-text">{{ testimonial.name.charAt(0) }}</span>
      </div>
      <div>
        <h4 class="font-semibold text-text-primary">{{ testimonial.name }}</h4>
        <p class="text-sm text-text-muted">{{ testimonial.position }}</p>
      </div>
    </div>
    
    <div class="flex items-center mb-4">
      <div class="flex">
        <Star 
          v-for="i in testimonial.rating" 
          :key="i" 
          class="w-5 h-5 text-neon-cyan fill-current" 
        />
      </div>
    </div>
    
    <blockquote class="text-text-secondary italic leading-relaxed">
      "{{ testimonial.content }}"
    </blockquote>
  </div>
</template>

<script setup lang="ts">
import { Star } from 'lucide-vue-next'
import type { Testimonial } from '~/types'

defineProps<{
  testimonial: Testimonial
}>()
</script>
