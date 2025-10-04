<template>
  <div class="matrix-container">
    <canvas ref="matrixCanvas" class="matrix-canvas"></canvas>
    <div class="matrix-overlay">
      <div class="code-rain">
        <div 
          v-for="i in 50" 
          :key="i" 
          class="code-column"
          :style="getColumnStyle(i)"
        >
          <span 
            v-for="j in 20" 
            :key="j"
            class="code-char"
            :style="getCharStyle(j)"
          >
            {{ getRandomChar() }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const matrixCanvas = ref<HTMLCanvasElement | null>(null)
const animationId = ref<number | null>(null)

const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン'
const codeChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?'

const getRandomChar = () => {
  return Math.random() < 0.5 ? 
    chars[Math.floor(Math.random() * chars.length)] :
    codeChars[Math.floor(Math.random() * codeChars.length)]
}

const getColumnStyle = (index: number) => {
  return {
    left: `${index * 2}%`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${3 + Math.random() * 4}s`
  }
}

const getCharStyle = (index: number) => {
  return {
    animationDelay: `${index * 0.1}s`,
    opacity: Math.random()
  }
}

const initMatrixCanvas = () => {
  if (!matrixCanvas.value) return
  
  const canvas = matrixCanvas.value
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  
  const drops: number[] = []
  const fontSize = 14
  const columns = canvas.width / fontSize
  
  for (let i = 0; i < columns; i++) {
    drops[i] = 1
  }
  
  const draw = () => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    
    ctx.fillStyle = '#00ff41'
    ctx.font = `${fontSize}px monospace`
    
    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)]
      ctx.fillText(text, i * fontSize, drops[i] * fontSize)
      
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0
      }
      drops[i]++
    }
    
    animationId.value = requestAnimationFrame(draw)
  }
  
  draw()
}

onMounted(() => {
  initMatrixCanvas()
  window.addEventListener('resize', () => {
    if (matrixCanvas.value) {
      matrixCanvas.value.width = window.innerWidth
      matrixCanvas.value.height = window.innerHeight
    }
  })
})

onUnmounted(() => {
  if (animationId.value) {
    cancelAnimationFrame(animationId.value)
  }
})
</script>

<style scoped>
.matrix-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.matrix-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.1;
}

.matrix-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(0, 255, 65, 0.03) 50%,
    transparent 100%
  );
}

.code-rain {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: space-between;
  overflow: hidden;
}

.code-column {
  position: absolute;
  top: -100%;
  width: 20px;
  height: 200%;
  animation: code-fall linear infinite;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.code-char {
  color: #00ff41;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  font-weight: bold;
  text-shadow: 0 0 5px #00ff41;
  animation: char-flicker 0.5s ease-in-out infinite alternate;
}

@keyframes code-fall {
  0% {
    transform: translateY(-100%);
    opacity: 1;
  }
  100% {
    transform: translateY(100vh);
    opacity: 0;
  }
}

@keyframes char-flicker {
  0% {
    opacity: 0.3;
    text-shadow: 0 0 5px #00ff41;
  }
  100% {
    opacity: 1;
    text-shadow: 0 0 20px #00ff41, 0 0 30px #00ff41;
  }
}
</style>
