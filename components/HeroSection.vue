<template>
  <section id="inicio" class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <!-- Efectos de fondo futuristas -->
    <div class="absolute inset-0">
      <!-- Grid hexagonal -->
      <HexagonalGrid />

      <!-- Spline 3D Viewer - Robot libre -->
      <div class="spline-container">
        <spline-viewer url="https://prod.spline.design/LB9Nq3sFJQX3QFoD/scene.splinecode"></spline-viewer>
      </div>

      <!-- Partículas sutiles -->
      <div class="minimal-particles">
        <div
          v-for="i in 20"
          :key="i"
          class="particle"
          :style="getParticleStyle(i)"
        ></div>
      </div>

      <!-- Líneas de energía minimalistas -->
      <div class="minimal-lines">
        <div class="line line-1"></div>
        <div class="line line-2"></div>
        <div class="line line-3"></div>
      </div>

      <!-- Resplandor sutil -->
      <div class="minimal-glow">
        <div class="glow-orb"></div>
      </div>
    </div>
    
    <!-- Contenido principal minimalista -->
    <div class="relative z-10 text-center max-w-5xl mx-auto px-6">
      <!-- Título minimalista -->
      <div class="hero-title">
        <h1 class="title-main">
          <span class="title-word">Eleva</span>
          <span class="title-word">tu</span>
          <span class="title-word">Plataforma</span>
        </h1>
        <h2 class="title-sub">
          al <span class="highlight">Siguiente Nivel</span>
        </h2>
      </div>

      <!-- Descripción elegante -->
      <div class="hero-description">
        <p class="description-text">
          Transformamos tu negocio con desarrollo de software personalizado
          y automatizaciones inteligentes que revolucionan tu operación
        </p>
      </div>

      <!-- CTAs minimalistas -->
      <div class="hero-actions">
        <button class="btn-primary-minimal">
          <span>Descubre el Futuro</span>
          <ArrowRight class="w-4 h-4" />
        </button>
        <button class="btn-secondary-minimal">
          Ver Nuestros Trabajos
        </button>
      </div>
    </div>

    <!-- Scroll indicator minimalista -->
    <div class="scroll-indicator-minimal">
      <div class="scroll-dot"></div>
      <span class="scroll-text">Scroll</span>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'

const getParticleStyle = (index: number) => {
  const size = Math.random() * 2 + 1
  const x = Math.random() * 100
  const y = Math.random() * 100
  const delay = Math.random() * 10

  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${x}%`,
    top: `${y}%`,
    animationDelay: `${delay}s`
  }
}
</script>

<style scoped>
/* Partículas minimalistas */
.minimal-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.particle {
  position: absolute;
  background: #00d4ff;
  border-radius: 50%;
  opacity: 0.6;
  animation: particle-float 8s ease-in-out infinite;
}

/* Líneas minimalistas */
.minimal-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.line {
  position: absolute;
  background: linear-gradient(90deg, transparent, #00d4ff, transparent);
  opacity: 0.3;
  animation: line-pulse 4s ease-in-out infinite;
}

.line-1 {
  width: 100%;
  height: 1px;
  top: 30%;
  animation-delay: 0s;
}

.line-2 {
  width: 1px;
  height: 100%;
  left: 20%;
  animation-delay: 1.3s;
}

.line-3 {
  width: 100%;
  height: 1px;
  bottom: 25%;
  animation-delay: 2.6s;
}

/* Resplandor sutil */
.minimal-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  pointer-events: none;
}

.glow-orb {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(0, 212, 255, 0.1), transparent);
  border-radius: 50%;
  animation: glow-pulse 6s ease-in-out infinite;
}

/* Título minimalista */
.hero-title {
  margin-bottom: 3rem;
}

.title-main {
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 300;
  line-height: 0.9;
  margin: 0;
  letter-spacing: -0.02em;
}

.title-word {
  display: inline-block;
  margin-right: 0.5rem;
  background: linear-gradient(135deg, #00d4ff, #00f5ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: word-reveal 1s ease-out forwards;
  opacity: 0;
  transform: translateY(30px);
  text-shadow: 0 0 20px rgba(0, 212, 255, 0.8), 0 0 40px rgba(0, 212, 255, 0.6), 0 0 60px rgba(0, 212, 255, 0.4);
  filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.5));
}

.title-word:nth-child(1) { animation-delay: 0.2s; }
.title-word:nth-child(2) { animation-delay: 0.4s; }
.title-word:nth-child(3) { animation-delay: 0.6s; }

.title-sub {
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  font-weight: 300;
  margin: 1rem 0 0 0;
  background: linear-gradient(135deg, #00d4ff, #00f5ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 0.05em;
  text-shadow: 0 0 20px rgba(0, 212, 255, 0.8), 0 0 40px rgba(0, 212, 255, 0.6), 0 0 60px rgba(0, 212, 255, 0.4);
  filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.5));
}

.highlight {
  font-weight: 400;
}

/* Descripción elegante */
.hero-description {
  margin-bottom: 4rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  padding: 0 2rem;
}

.description-text {
  font-size: clamp(1.4rem, 3vw, 2rem);
  line-height: 1.7;
  background: linear-gradient(135deg, #00d4ff, #00f5ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 400;
  letter-spacing: 0.02em;
  text-shadow: 0 0 20px rgba(0, 212, 255, 0.8), 0 0 40px rgba(0, 212, 255, 0.6), 0 0 60px rgba(0, 212, 255, 0.4);
  filter: drop-shadow(0 0 12px rgba(0, 212, 255, 0.5));
}

/* CTAs minimalistas */
.hero-actions {
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary-minimal {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #00d4ff, #00f5ff);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 500;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 212, 255, 0.5), 0 0 30px rgba(0, 212, 255, 0.3);
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
  filter: drop-shadow(0 0 15px rgba(0, 212, 255, 0.4));
}

.btn-primary-minimal:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 40px rgba(0, 212, 255, 0.7), 0 0 50px rgba(0, 212, 255, 0.5);
  background: linear-gradient(135deg, #00bfff, #00ffff);
  filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.6));
}

.btn-secondary-minimal {
  background: transparent;
  color: #a1a1aa;
  border: 1px solid #374151;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 500;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary-minimal:hover {
  color: #00d4ff;
  border-color: #00d4ff;
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(0, 212, 255, 0.3);
}

/* Scroll indicator minimalista */
.scroll-indicator-minimal {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: #71717a;
}

.scroll-dot {
  width: 6px;
  height: 6px;
  background: #00d4ff;
  border-radius: 50%;
  animation: scroll-bounce 2s ease-in-out infinite;
}

.scroll-text {
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Spline 3D Container - Robot libre */
.spline-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.spline-container spline-viewer {
  width: 100%;
  height: 100%;
  opacity: 0.9;
  filter: brightness(1.2) contrast(1.1) saturate(1.1);
  mix-blend-mode: screen;
  animation: spline-fade-in 3s ease-in-out;
}

/* Animaciones */
@keyframes particle-float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.6;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 1;
  }
}

@keyframes line-pulse {
  0%, 100% {
    opacity: 0.1;
    transform: scaleX(0.8);
  }
  50% {
    opacity: 0.4;
    transform: scaleX(1);
  }
}

@keyframes glow-pulse {
  0%, 100% {
    opacity: 0.3;
    transform: scale(0.8);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

@keyframes word-reveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scroll-bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(10px);
  }
}

@keyframes spline-fade-in {
  0% {
    opacity: 0;
    transform: scale(1.05);
  }
  100% {
    opacity: 0.9;
    transform: scale(1);
  }
}

/* Responsive */
@media (min-width: 1024px) {
  .description-text {
    font-size: 2.2rem;
    line-height: 1.8;
    text-shadow: 0 0 25px rgba(0, 212, 255, 0.9), 0 0 50px rgba(0, 212, 255, 0.7), 0 0 75px rgba(0, 212, 255, 0.5);
    filter: drop-shadow(0 0 15px rgba(0, 212, 255, 0.6));
  }
  
  .hero-description {
    max-width: 800px;
    padding: 0 3rem;
  }
}

@media (max-width: 768px) {
  .hero-actions {
    flex-direction: column;
    align-items: center;
  }

  .btn-primary-minimal,
  .btn-secondary-minimal {
    width: 100%;
    max-width: 300px;
  }

  .description-text {
    font-size: 1.1rem;
  }
  
  .spline-container {
    opacity: 0.7;
  }
  
  .spline-container spline-viewer {
    opacity: 0.7;
    filter: brightness(1.1) contrast(1.1);
  }
}
</style>


