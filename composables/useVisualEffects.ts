import { ref, onMounted, onUnmounted } from 'vue'

export const useVisualEffects = () => {
  const canvas = ref<HTMLCanvasElement | null>(null)
  const ctx = ref<CanvasRenderingContext2D | null>(null)
  const particles = ref<Particle[]>([])
  const connections = ref<Connection[]>([])
  const mouse = ref({ x: 0, y: 0 })
  const animationId = ref<number | null>(null)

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
  }

  interface Connection {
    from: Particle
    to: Particle
    distance: number
    alpha: number
  }

  const colors = [
    '#00f5ff', '#8b5cf6', '#06ffa5', '#ff0080', '#ff6b35'
  ]

  const createParticle = (x: number, y: number): Particle => ({
    x,
    y,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
    size: Math.random() * 4 + 1,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 1,
    life: 0,
    maxLife: Math.random() * 300 + 200
  })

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
      
      if (distance < 150) {
        particle.vx += dx * 0.0001
        particle.vy += dy * 0.0001
      }
      
      return particle.life < particle.maxLife
    })
  }

  const updateConnections = () => {
    connections.value = []
    
    for (let i = 0; i < particles.value.length; i++) {
      for (let j = i + 1; j < particles.value.length; j++) {
        const p1 = particles.value[i]
        const p2 = particles.value[j]
        const dx = p1.x - p2.x
        const dy = p1.y - p2.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 120) {
          connections.value.push({
            from: p1,
            to: p2,
            distance,
            alpha: (120 - distance) / 120 * 0.5
          })
        }
      }
    }
  }

  const drawParticles = () => {
    if (!ctx.value) return
    
    ctx.value.clearRect(0, 0, window.innerWidth, window.innerHeight)
    
    // Dibujar conexiones
    connections.value.forEach(connection => {
      ctx.value!.globalAlpha = connection.alpha
      ctx.value!.strokeStyle = '#00f5ff'
      ctx.value!.lineWidth = 1
      ctx.value!.beginPath()
      ctx.value!.moveTo(connection.from.x, connection.from.y)
      ctx.value!.lineTo(connection.to.x, connection.to.y)
      ctx.value!.stroke()
    })
    
    // Dibujar partículas
    particles.value.forEach(particle => {
      ctx.value!.globalAlpha = particle.alpha
      ctx.value!.fillStyle = particle.color
      ctx.value!.shadowBlur = 20
      ctx.value!.shadowColor = particle.color
      ctx.value!.beginPath()
      ctx.value!.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      ctx.value!.fill()
    })
    
    ctx.value!.globalAlpha = 1
    ctx.value!.shadowBlur = 0
  }

  const animate = () => {
    updateParticles()
    updateConnections()
    drawParticles()
    
    // Agregar nuevas partículas ocasionalmente
    if (Math.random() < 0.1) {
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
    if (Math.random() < 0.3) {
      particles.value.push(createParticle(e.clientX, e.clientY))
    }
  }

  const init = () => {
    if (!canvas.value) return
    
    canvas.value.width = window.innerWidth
    canvas.value.height = window.innerHeight
    ctx.value = canvas.value.getContext('2d')
    
    // Crear partículas iniciales
    for (let i = 0; i < 50; i++) {
      particles.value.push(createParticle(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight
      ))
    }
    
    animate()
  }

  onMounted(() => {
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', () => {
      if (canvas.value) {
        canvas.value.width = window.innerWidth
        canvas.value.height = window.innerHeight
      }
    })
  })

  onUnmounted(() => {
    if (animationId.value) {
      cancelAnimationFrame(animationId.value)
    }
    window.removeEventListener('mousemove', handleMouseMove)
  })

  return {
    canvas,
    init
  }
}
