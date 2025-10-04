<template>
  <div class="min-h-screen">
    <!-- Navbar -->
    <Navbar />
    
    <!-- Hero Section -->
    <HeroSection />
    
    <!-- Servicios -->
    <ServicesSection />
    
    <!-- Portfolio de Clientes -->
    <ClientsSection />
    
    <!-- Tecnologías -->
    <TechStackSection />
    
    <!-- Contacto -->
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
// Meta tags para SEO
useHead({
  title: 'Desarrollo de Software y Automatizaciones | Eleva tu Plataforma',
  meta: [
    { name: 'description', content: 'Transformamos tu negocio con desarrollo de software personalizado y automatizaciones inteligentes con n8n. Lleva tu plataforma al siguiente nivel.' },
    { name: 'keywords', content: 'desarrollo software, automatizaciones, n8n, desarrollo web, aplicaciones personalizadas' }
  ],
  script: [
    {
      src: 'https://unpkg.com/@splinetool/viewer@1.10.73/build/spline-viewer.js',
      type: 'module'
    }
  ]
})
</script>
