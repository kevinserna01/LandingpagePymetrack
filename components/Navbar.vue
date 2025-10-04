<template>
  <nav class="navbar" :class="{ 'navbar-scrolled': isScrolled }">
    <div class="navbar-container">
      <!-- Logo -->
      <div class="navbar-logo">
        <div class="logo-icon">
          <div class="logo-core"></div>
        </div>
        <span class="logo-text">FuturoTech</span>
      </div>
      
      <!-- Menu Items -->
      <div class="navbar-menu" :class="{ 'menu-open': isMenuOpen }">
        <a 
          v-for="item in menuItems" 
          :key="item.id"
          :href="item.href"
          class="menu-item"
          @click="scrollToSection(item.href)"
        >
          <span class="menu-text">{{ item.name }}</span>
          <div class="menu-indicator"></div>
        </a>
      </div>
      
      <!-- CTA Button -->
      <div class="navbar-cta">
        <button class="cta-button" @click="scrollToSection('#contacto')">
          <span>Contactar</span>
          <div class="button-glow"></div>
        </button>
      </div>
      
      <!-- Mobile Menu Toggle -->
      <button 
        class="mobile-menu-toggle"
        @click="toggleMenu"
        :class="{ 'menu-open': isMenuOpen }"
      >
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
    </div>
    
    <!-- Mobile Menu Overlay -->
    <div 
      class="mobile-overlay" 
      :class="{ 'overlay-open': isMenuOpen }"
      @click="closeMenu"
    ></div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const menuItems = [
  { id: 1, name: 'Inicio', href: '#inicio' },
  { id: 2, name: 'Servicios', href: '#servicios' },
  { id: 3, name: 'Clientes', href: '#clientes' },
  { id: 4, name: 'Tecnologías', href: '#tecnologias' },
  { id: 5, name: 'Contacto', href: '#contacto' }
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const scrollToSection = (href: string) => {
  const element = document.querySelector(href)
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    })
  }
  closeMenu()
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(10, 10, 10, 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(0, 245, 255, 0.2);
  transition: all 0.3s ease;
}

.navbar-scrolled {
  background: rgba(10, 10, 10, 0.95);
  border-bottom-color: rgba(0, 245, 255, 0.4);
  box-shadow: 0 4px 20px rgba(0, 245, 255, 0.1);
}

.navbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* Logo */
.navbar-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
}

.logo-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

      .logo-core {
        width: 16px;
        height: 16px;
        background: linear-gradient(45deg, #00d4ff, #00f5ff);
        border-radius: 50%;
        box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
      }

      .logo-text {
        font-size: 1.5rem;
        font-weight: 800;
        background: linear-gradient(45deg, #00d4ff, #00f5ff, #00ffff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-shadow: 0 0 20px rgba(0, 212, 255, 0.8), 0 0 40px rgba(0, 212, 255, 0.6), 0 0 60px rgba(0, 212, 255, 0.4);
        filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.5));
      }

/* Menu */
.navbar-menu {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.menu-item {
  position: relative;
  color: #a1a1aa;
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.menu-item:hover {
  color: #00d4ff;
  background: rgba(0, 212, 255, 0.1);
}

.menu-indicator {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #00d4ff, #00f5ff);
  transition: width 0.3s ease;
}

.menu-item:hover .menu-indicator {
  width: 100%;
}

/* CTA Button */
.cta-button {
  position: relative;
  background: linear-gradient(45deg, #00d4ff, #00f5ff);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(0, 212, 255, 0.4), 0 0 30px rgba(0, 212, 255, 0.3);
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
  filter: drop-shadow(0 0 15px rgba(0, 212, 255, 0.4));
}

.button-glow {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.5s ease;
}

.cta-button:hover .button-glow {
  left: 100%;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 212, 255, 0.6), 0 0 40px rgba(0, 212, 255, 0.4);
  background: linear-gradient(45deg, #00bfff, #00ffff);
  filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.6));
}

/* Mobile Menu Toggle */
.mobile-menu-toggle {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.hamburger-line {
  width: 25px;
  height: 3px;
  background: #00f5ff;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.mobile-menu-toggle.menu-open .hamburger-line:nth-child(1) {
  transform: rotate(45deg) translate(6px, 6px);
}

.mobile-menu-toggle.menu-open .hamburger-line:nth-child(2) {
  opacity: 0;
}

.mobile-menu-toggle.menu-open .hamburger-line:nth-child(3) {
  transform: rotate(-45deg) translate(6px, -6px);
}

/* Mobile Overlay */
.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  z-index: 999;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.mobile-overlay.overlay-open {
  opacity: 1;
  visibility: visible;
}

/* Responsive */
@media (max-width: 768px) {
  .navbar-container {
    padding: 1rem;
  }
  
  .navbar-menu {
    position: fixed;
    top: 0;
    right: -100%;
    width: 80%;
    max-width: 300px;
    height: 100vh;
    background: rgba(10, 10, 10, 0.95);
    backdrop-filter: blur(20px);
    border-left: 1px solid rgba(0, 245, 255, 0.2);
    flex-direction: column;
    justify-content: center;
    gap: 2rem;
    transition: right 0.3s ease;
    z-index: 1001;
  }
  
  .navbar-menu.menu-open {
    right: 0;
  }
  
  .menu-item {
    font-size: 1.2rem;
    padding: 1rem;
    text-align: center;
  }
  
  .navbar-cta {
    display: none;
  }
  
  .mobile-menu-toggle {
    display: flex;
  }
}

</style>
