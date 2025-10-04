import { ref, onMounted, onUnmounted } from 'vue'

export const use3DEffects = () => {
  const container = ref<HTMLElement | null>(null)
  const mouse = ref({ x: 0, y: 0 })
  const isHovering = ref(false)

  const handleMouseMove = (e: MouseEvent) => {
    if (!container.value) return
    
    const rect = container.value.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    mouse.value.x = (e.clientX - centerX) / (rect.width / 2)
    mouse.value.y = (e.clientY - centerY) / (rect.height / 2)
  }

  const handleMouseEnter = () => {
    isHovering.value = true
  }

  const handleMouseLeave = () => {
    isHovering.value = false
    mouse.value = { x: 0, y: 0 }
  }

  const getTransform = () => {
    const rotateX = mouse.value.y * 10
    const rotateY = mouse.value.x * 10
    const translateZ = isHovering.value ? 50 : 0
    
    return `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(${translateZ}px)`
  }

  onMounted(() => {
    if (container.value) {
      container.value.addEventListener('mousemove', handleMouseMove)
      container.value.addEventListener('mouseenter', handleMouseEnter)
      container.value.addEventListener('mouseleave', handleMouseLeave)
    }
  })

  onUnmounted(() => {
    if (container.value) {
      container.value.removeEventListener('mousemove', handleMouseMove)
      container.value.removeEventListener('mouseenter', handleMouseEnter)
      container.value.removeEventListener('mouseleave', handleMouseLeave)
    }
  })

  return {
    container,
    getTransform,
    isHovering
  }
}
