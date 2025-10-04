<template>
  <div class="advanced-particles">
    <canvas ref="particlesCanvas" class="particles-canvas"></canvas>
    <div class="particle-overlay">
      <div 
        v-for="i in 100" 
        :key="i" 
        class="floating-particle"
        :style="getParticleStyle(i)"
      ></div>
    </div>
    <div class="energy-grid">
      <div 
        v-for="i in 20" 
        :key="i" 
        class="grid-line"
        :style="getGridLineStyle(i)"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const particlesCanvas = ref<HTMLCanvasElement | null>(null)
const animationId = ref<number | null>(null)
const particles = ref<Particle[]>([])
const mouse = ref({ x: 0, y: 0 })

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  color: string
  alpha: number
  life: number
  maxLife: number
  type: 'glow' | 'sparkle' | 'energy'
}

const colors = [
  '#00f5ff', '#8b5cf6', '#06ffa5', '#ff0080', '#ff6b35', '#f59e0b'
]

const particleTypes = ['glow', 'sparkle', 'energy'] as const

const createParticle = (x: number, y: number): Particle => ({
  x,
  y,
  vx: (Math.random() - 0.5) * 4,
  vy: (Math.random() - 0.5) * 4,
  size: Math.random() * 6 + 2,
  color: colors[Math.floor(Math.random() * colors.length)],
  alpha: 1,
  life: 0,
  maxLife: Math.random() * 200 + 100,
  type: particleTypes[Math.floor(Math.random() * particleTypes.length)]
})

const getParticleStyle = (index: number) => {
  const angle = (index / 100) * 360
  const radius = 300 + Math.sin(Date.now() * 0.001 + index) * 100
  const x = Math.cos(angle * Math.PI / 180) * radius
  const y = Math.sin(angle * Math.PI / 180) * radius
  
  return {
    left: `calc(50% + ${x}px)`,
    top: `calc(50% + ${y}px)`,
    animationDelay: `${index * 0.1}s`,
    animationDuration: `${8 + Math.random() * 8}s`
  }
}

const getGridLineStyle = (index: number) => {
  const isVertical = index % 2 === 0
  const position = (index / 20) * 100
  
  return {
    [isVertical ? 'left' : 'top']: `${position}%`,
    [isVertical ? 'width' : 'height']: '1px',
    [isVertical ? 'height' : 'width']: '100%',
    animationDelay: `${index * 0.2}s`
  }
}

const updateParticles = () => {
  particles.value = particles.value.filter(particle => {
    particle.x += particle.vx
    particle.y += particle.vy
    particle.life++
    particle.alpha = 1 - (particle.life / particle.maxLife)
    
    // Rebote en los bordes
    if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1
    if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1
    
    // Atracción hacia el mouse
    const dx = mouse.value.x - particle.x
    const dy = mouse.value.y - particle.y
    const distance = Math.sqrt(dx * dx + dy * dy)
    
    if (distance < 200) {
      particle.vx += dx * 0.0002
      particle.vy += dy * 0.0002
    }
    
    return particle.life < particle.maxLife
  })
}

const drawParticles = () => {
  if (!particlesCanvas.value) return
  
  const canvas = particlesCanvas.value
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  
  // Dibujar conexiones entre partículas
  for (let i = 0; i < particles.value.length; i++) {
    for (let j = i + 1; j < particles.value.length; j++) {
      const p1 = particles.value[i]
      const p2 = particles.value[j]
      const dx = p1.x - p2.x
      const dy = p1.y - p2.y
      const distance = Math.sqrt(dx * dx + dy * dy)
      
      if (distance < 150) {
        ctx.globalAlpha = (150 - distance) / 150 * 0.3
        ctx.strokeStyle = '#00f5ff'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.stroke()
      }
    }
  }
  
  // Dibujar partículas
  particles.value.forEach(particle => {
    ctx.globalAlpha = particle.alpha
    
    if (particle.type === 'glow') {
      ctx.fillStyle = particle.color
      ctx.shadowBlur = 20
      ctx.shadowColor = particle.color
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      ctx.fill()
    } else if (particle.type === 'sparkle') {
      ctx.fillStyle = particle.color
      ctx.shadowBlur = 15
      ctx.shadowColor = particle.color
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size / 2, 0, Math.PI * 2)
      ctx.fill()
    } else if (particle.type === 'energy') {
      ctx.strokeStyle = particle.color
      ctx.lineWidth = 2
      ctx.shadowBlur = 10
      ctx.shadowColor = particle.color
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      ctx.stroke()
    }
  })
  
  ctx.globalAlpha = 1
  ctx.shadowBlur = 0
}

const animate = () => {
  updateParticles()
  drawParticles()
  
  // Agregar nuevas partículas
  if (Math.random() < 0.3) {
    particles.value.push(createParticle(
      Math.random() * window.innerWidth,
      Math.random() * window.innerHeight
    ))
  }
  
  animationId.value = requestAnimationFrame(animate)
}

const handleMouseMove = (e: MouseEvent) => {
  mouse.value.x = e.clientX
  mouse.value.y = e.clientY
  
  // Crear partículas en la posición del mouse
  if (Math.random() < 0.5) {
    particles.value.push(createParticle(e.clientX, e.clientY))
  }
}

onMounted(() => {
  if (particlesCanvas.value) {
    particlesCanvas.value.width = window.innerWidth
    particlesCanvas.value.height = window.innerHeight
    
    // Crear partículas iniciales
    for (let i = 0; i < 80; i++) {
      particles.value.push(createParticle(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight
      ))
    }
    
    animate()
  }
  
  window.addEventListener('mousemove', handleMouseMove)
  window.addEventListener('resize', () => {
    if (particlesCanvas.value) {
      particlesCanvas.value.width = window.innerWidth
      particlesCanvas.value.height = window.innerHeight
    }
  })
})

onUnmounted(() => {
  if (animationId.value) {
    cancelAnimationFrame(animationId.value)
  }
  window.removeEventListener('mousemove', handleMouseMove)
})
</script>

<style scoped>
.advanced-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.particles-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.particle-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.floating-particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: radial-gradient(circle, #00f5ff, transparent);
  border-radius: 50%;
  animation: float-orbit linear infinite;
  box-shadow: 0 0 10px #00f5ff;
}

.energy-grid {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.grid-line {
  position: absolute;
  background: linear-gradient(90deg, transparent, #00f5ff, transparent);
  animation: grid-pulse 4s ease-in-out infinite;
}

@keyframes float-orbit {
  0% {
    transform: rotate(0deg) translateX(300px) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: rotate(360deg) translateX(300px) rotate(-360deg);
    opacity: 0;
  }
}

@keyframes grid-pulse {
  0%, 100% {
    opacity: 0.1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.1);
  }
}
</style>
