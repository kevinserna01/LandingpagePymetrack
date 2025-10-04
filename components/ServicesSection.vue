<template>
  <section id="servicios" class="py-24 px-4">
    <div class="max-w-7xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-5xl font-bold mb-6 gradient-text animate-fade-in-up">
          Nuestros Servicios
        </h2>
        <p class="text-xl text-text-muted max-w-3xl mx-auto animate-fade-in-up" style="animation-delay: 0.3s">
          Soluciones tecnológicas que transforman ideas en realidades digitales
        </p>
      </div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ServiceCard
          v-for="(service, index) in services"
          :key="service.id"
          :service="service"
          :style="{ animationDelay: `${0.1 * index}s` }"
          class="animate-fade-in-up"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Code, Zap, Database, Smartphone, Cloud, Shield } from 'lucide-vue-next'
import type { Service } from '~/types'

const services: Service[] = [
  {
    id: 1,
    title: 'Desarrollo de Software',
    description: 'Aplicaciones web y móviles personalizadas que se adaptan perfectamente a tus necesidades de negocio.',
    icon: Code,
    features: ['Aplicaciones Web', 'Apps Móviles', 'APIs RESTful', 'Bases de Datos']
  },
  {
    id: 2,
    title: 'Automatizaciones n8n',
    description: 'Conecta todas tus herramientas y automatiza procesos complejos con workflows inteligentes.',
    icon: Zap,
    features: ['Workflows Personalizados', 'Integraciones API', 'Procesos Automatizados', 'Monitoreo en Tiempo Real']
  },
  {
    id: 3,
    title: 'Arquitectura de Datos',
    description: 'Diseñamos sistemas robustos y escalables para manejar grandes volúmenes de información.',
    icon: Database,
    features: ['Bases de Datos Optimizadas', 'Data Warehousing', 'ETL Processes', 'Analytics Avanzados']
  },
  {
    id: 4,
    title: 'Aplicaciones Móviles',
    description: 'Apps nativas e híbridas que ofrecen la mejor experiencia de usuario en cualquier dispositivo.',
    icon: Smartphone,
    features: ['iOS & Android', 'React Native', 'Flutter', 'PWA']
  },
  {
    id: 5,
    title: 'Cloud & DevOps',
    description: 'Despliegue y gestión de aplicaciones en la nube con las mejores prácticas de DevOps.',
    icon: Cloud,
    features: ['AWS/Azure/GCP', 'Docker & Kubernetes', 'CI/CD Pipelines', 'Monitoreo 24/7']
  },
  {
    id: 6,
    title: 'Seguridad & Compliance',
    description: 'Protegemos tus datos y sistemas con las más altas medidas de seguridad y cumplimiento.',
    icon: Shield,
    features: ['Auditorías de Seguridad', 'GDPR Compliance', 'Penetration Testing', 'Backup & Recovery']
  }
]
</script>

<style scoped>
/* Servicios section - sin spline */
</style>
