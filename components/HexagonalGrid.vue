<template>
  <div class="hexagonal-grid-container">
    <div class="hex-grid">
      <div
        v-for="i in 50"
        :key="i"
        class="hexagon"
        :style="getHexagonStyle(i)"
      ></div>
    </div>
    
    <!-- Energy Lines -->
    <div class="energy-lines">
      <div class="energy-line line-1"></div>
      <div class="energy-line line-2"></div>
      <div class="energy-line line-3"></div>
      <div class="energy-line line-4"></div>
    </div>
    
    <!-- Floating Dots -->
    <div class="floating-dots">
      <div
        v-for="i in 20"
        :key="i"
        class="dot"
        :style="getDotStyle(i)"
      ></div>
    </div>
  </div>
</template>

<script setup lang="ts">
const getHexagonStyle = (index: number) => {
  const size = Math.random() * 20 + 10
  const x = Math.random() * 100
  const y = Math.random() * 100
  const delay = Math.random() * 5
  const opacity = Math.random() * 0.3 + 0.1
  
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${x}%`,
    top: `${y}%`,
    animationDelay: `${delay}s`,
    opacity: opacity
  }
}

const getDotStyle = (index: number) => {
  const size = Math.random() * 4 + 2
  const x = Math.random() * 100
  const y = Math.random() * 100
  const delay = Math.random() * 8
  const opacity = Math.random() * 0.6 + 0.2
  
  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${x}%`,
    top: `${y}%`,
    animationDelay: `${delay}s`,
    opacity: opacity
  }
}
</script>

<style scoped>
.hexagonal-grid-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
}

.hex-grid {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

      .hexagon {
        position: absolute;
        background: linear-gradient(45deg, rgba(0, 212, 255, 0.2), rgba(0, 245, 255, 0.2));
        clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        animation: hex-float 12s ease-in-out infinite;
        border: 1px solid rgba(0, 212, 255, 0.4);
        box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
      }

.energy-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.energy-line {
  position: absolute;
  background: linear-gradient(90deg, transparent, #00d4ff, transparent);
  opacity: 0.4;
  animation: line-sweep 8s ease-in-out infinite;
}

.line-1 {
  top: 20%;
  left: 0;
  width: 100%;
  height: 1px;
  animation-delay: 0s;
}

.line-2 {
  top: 50%;
  left: 0;
  width: 100%;
  height: 1px;
  animation-delay: 2s;
}

.line-3 {
  top: 80%;
  left: 0;
  width: 100%;
  height: 1px;
  animation-delay: 4s;
}

.line-4 {
  top: 0;
  left: 30%;
  width: 1px;
  height: 100%;
  animation-delay: 6s;
}

.floating-dots {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.dot {
  position: absolute;
  background: radial-gradient(circle, #00d4ff, transparent);
  border-radius: 50%;
  animation: dot-float 10s ease-in-out infinite;
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.8);
}

/* Animations */
@keyframes hex-float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.1;
  }
  25% {
    transform: translateY(-10px) rotate(90deg);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-5px) rotate(180deg);
    opacity: 0.2;
  }
  75% {
    transform: translateY(-15px) rotate(270deg);
    opacity: 0.4;
  }
}

@keyframes line-sweep {
  0%, 100% {
    opacity: 0.2;
    transform: scaleX(0.5);
  }
  50% {
    opacity: 0.8;
    transform: scaleX(1.2);
  }
}

@keyframes dot-float {
  0%, 100% {
    transform: translateY(0px) scale(1);
    opacity: 0.2;
  }
  25% {
    transform: translateY(-20px) scale(1.2);
    opacity: 0.6;
  }
  50% {
    transform: translateY(-10px) scale(0.8);
    opacity: 0.4;
  }
  75% {
    transform: translateY(-30px) scale(1.1);
    opacity: 0.8;
  }
}

/* Responsive */
@media (max-width: 768px) {
  .hexagon {
    width: 15px !important;
    height: 15px !important;
  }
  
  .dot {
    width: 3px !important;
    height: 3px !important;
  }
  
  .energy-line {
    height: 0.5px;
  }
}
</style>
