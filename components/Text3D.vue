<template>
  <div class="text-3d-container" ref="container">
    <div class="text-3d" :style="{ transform: getTransform() }">
      <h1 class="main-title">
        <span class="word" data-word="Eleva">Eleva</span>
        <span class="word" data-word="tu">tu</span>
        <span class="word" data-word="Plataforma">Plataforma</span>
      </h1>
      <h2 class="subtitle">
        <span class="word" data-word="al">al</span>
        <span class="word" data-word="Siguiente">Siguiente</span>
        <span class="word" data-word="Nivel">Nivel</span>
      </h2>
    </div>
    
    <!-- Efectos de resplandor -->
    <div class="glow-effects">
      <div class="glow-circle glow-1"></div>
      <div class="glow-circle glow-2"></div>
      <div class="glow-circle glow-3"></div>
    </div>
    
    <!-- Partículas de texto -->
    <div class="text-particles">
      <div 
        v-for="i in 50" 
        :key="i" 
        class="text-particle"
        :style="getTextParticleStyle(i)"
      >
        {{ getRandomChar() }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { use3DEffects } from '~/composables/use3DEffects'

const { container, getTransform } = use3DEffects()

const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?'

const getRandomChar = () => {
  return chars[Math.floor(Math.random() * chars.length)]
}

const getTextParticleStyle = (index: number) => {
  const angle = (index / 50) * 360
  const radius = 200 + Math.sin(Date.now() * 0.001 + index) * 50
  const x = Math.cos(angle * Math.PI / 180) * radius
  const y = Math.sin(angle * Math.PI / 180) * radius
  
  return {
    left: `calc(50% + ${x}px)`,
    top: `calc(50% + ${y}px)`,
    animationDelay: `${index * 0.1}s`,
    animationDuration: `${3 + Math.random() * 2}s`
  }
}

onMounted(() => {
  // Animar las palabras con delay
  const words = document.querySelectorAll('.word')
  words.forEach((word, index) => {
    setTimeout(() => {
      word.classList.add('animate')
    }, index * 200)
  })
})
</script>

<style scoped>
.text-3d-container {
  position: relative;
  perspective: 1000px;
  transform-style: preserve-3d;
}

.text-3d {
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.1s ease;
}

.main-title {
  font-size: clamp(3rem, 8vw, 8rem);
  font-weight: 900;
  margin: 0;
  line-height: 0.9;
  text-align: center;
  position: relative;
  z-index: 2;
}

.subtitle {
  font-size: clamp(1.5rem, 4vw, 4rem);
  font-weight: 700;
  margin: 0;
  line-height: 1;
  text-align: center;
  position: relative;
  z-index: 2;
  margin-top: 1rem;
}

.word {
  display: inline-block;
  position: relative;
  margin: 0 0.1em;
  background: linear-gradient(
    45deg,
    #00f5ff 0%,
    #8b5cf6 25%,
    #06ffa5 50%,
    #ff0080 75%,
    #00f5ff 100%
  );
  background-size: 400% 400%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: gradient-shift 3s ease-in-out infinite;
  opacity: 0;
  transform: translateY(50px) rotateX(90deg);
  transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.word.animate {
  opacity: 1;
  transform: translateY(0) rotateX(0deg);
}

.word::before {
  content: attr(data-word);
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(45deg, #00f5ff, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: blur(2px);
  z-index: -1;
  animation: text-glow 2s ease-in-out infinite alternate;
}

.word::after {
  content: attr(data-word);
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(45deg, #ff0080, #06ffa5);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: blur(4px);
  z-index: -2;
  animation: text-glow 2s ease-in-out infinite alternate-reverse;
}

.glow-effects {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.glow-circle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 245, 255, 0.1), transparent);
  animation: glow-pulse 4s ease-in-out infinite;
}

.glow-1 {
  width: 200px;
  height: 200px;
  animation-delay: 0s;
}

.glow-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.1), transparent);
  animation-delay: 1.3s;
}

.glow-3 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(6, 255, 165, 0.1), transparent);
  animation-delay: 2.6s;
}

.text-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.text-particle {
  position: absolute;
  color: #00f5ff;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  font-weight: bold;
  text-shadow: 0 0 10px currentColor;
  animation: text-particle-float linear infinite;
}

@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes text-glow {
  0% {
    opacity: 0.5;
    transform: scale(1);
  }
  100% {
    opacity: 1;
    transform: scale(1.05);
  }
}

@keyframes glow-pulse {
  0%, 100% {
    opacity: 0.3;
    transform: translate(-50%, -50%) scale(0.8);
  }
  50% {
    opacity: 0.8;
    transform: translate(-50%, -50%) scale(1.2);
  }
}

@keyframes text-particle-float {
  0% {
    transform: translateY(100vh) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(-100px) rotate(360deg);
    opacity: 0;
  }
}

/* Efectos de hover */
.text-3d-container:hover .word {
  animation-play-state: paused;
  transform: translateY(-5px) scale(1.05);
}

.text-3d-container:hover .glow-circle {
  animation-duration: 1s;
}
</style>
