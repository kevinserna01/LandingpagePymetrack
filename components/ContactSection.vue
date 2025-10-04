<template>
  <section id="contacto" class="py-24 px-4 bg-gradient-to-b from-dark-surface/50 to-transparent">
    <div class="max-w-4xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="text-5xl font-bold mb-6 gradient-text animate-fade-in-up">
          ¿Listo para el Futuro?
        </h2>
        <p class="text-xl text-text-muted max-w-3xl mx-auto animate-fade-in-up" style="animation-delay: 0.3s">
          Transformemos tu idea en una realidad digital que revolucione tu industria
        </p>
      </div>
      
      <div class="glass-card p-8 lg:p-12 animate-fade-in-up" style="animation-delay: 0.6s">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-text-primary mb-2">
                Nombre Completo
              </label>
              <input
                v-model="form.name"
                type="text"
                required
                 class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-robot-blue focus:ring-2 focus:ring-robot-blue/20 transition-all duration-300"
                placeholder="Tu nombre"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-text-primary mb-2">
                Email
              </label>
              <input
                v-model="form.email"
                type="email"
                required
                 class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-robot-blue focus:ring-2 focus:ring-robot-blue/20 transition-all duration-300"
                placeholder="tu@email.com"
              />
            </div>
          </div>
          
          <div class="grid md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-text-primary mb-2">
                Empresa
              </label>
              <input
                v-model="form.company"
                type="text"
                 class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-robot-blue focus:ring-2 focus:ring-robot-blue/20 transition-all duration-300"
                placeholder="Nombre de tu empresa"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-text-primary mb-2">
                Servicio de Interés
              </label>
              <select
                v-model="form.service"
                 class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-robot-blue focus:ring-2 focus:ring-robot-blue/20 transition-all duration-300"
              >
                <option value="">Selecciona un servicio</option>
                <option value="desarrollo-software">Desarrollo de Software</option>
                <option value="automatizaciones">Automatizaciones n8n</option>
                <option value="aplicaciones-moviles">Aplicaciones Móviles</option>
                <option value="cloud-devops">Cloud & DevOps</option>
                <option value="consultoria">Consultoría</option>
              </select>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-text-primary mb-2">
              Mensaje
            </label>
            <textarea
              v-model="form.message"
              rows="5"
              required
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-neon-blue focus:ring-2 focus:ring-neon-blue/20 transition-all duration-300 resize-none"
              placeholder="Cuéntanos sobre tu proyecto..."
            ></textarea>
          </div>
          
          <div class="text-center">
            <button
              type="submit"
              :disabled="isSubmitting"
              class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="!isSubmitting">Enviar Mensaje</span>
              <span v-else>Enviando...</span>
              <ArrowRight class="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>
      
      <!-- Información de contacto -->
      <div class="grid md:grid-cols-3 gap-8 mt-16">
        <div class="text-center animate-fade-in-up" style="animation-delay: 0.9s">
           <div class="w-16 h-16 bg-gradient-to-br from-robot-blue/20 to-robot-purple/20 rounded-full flex items-center justify-center mx-auto mb-4">
             <Mail class="w-8 h-8 text-robot-blue" />
           </div>
          <h3 class="font-semibold text-text-primary mb-2">Email</h3>
          <p class="text-text-muted">contacto@futurotech.com</p>
        </div>
        
        <div class="text-center animate-fade-in-up" style="animation-delay: 1.1s">
           <div class="w-16 h-16 bg-gradient-to-br from-robot-cyan/20 to-robot-pink/20 rounded-full flex items-center justify-center mx-auto mb-4">
             <Phone class="w-8 h-8 text-robot-cyan" />
           </div>
          <h3 class="font-semibold text-text-primary mb-2">Teléfono</h3>
          <p class="text-text-muted">+1 (555) 123-4567</p>
        </div>
        
        <div class="text-center animate-fade-in-up" style="animation-delay: 1.3s">
           <div class="w-16 h-16 bg-gradient-to-br from-robot-purple/20 to-robot-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
             <MapPin class="w-8 h-8 text-robot-purple" />
           </div>
          <h3 class="font-semibold text-text-primary mb-2">Ubicación</h3>
          <p class="text-text-muted">Madrid, España</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-vue-next'
import type { ContactForm } from '~/types'

const form = ref<ContactForm>({
  name: '',
  email: '',
  company: '',
  service: '',
  message: ''
})

const isSubmitting = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  
  try {
    // Aquí iría la lógica para enviar el formulario
    console.log('Formulario enviado:', form.value)
    
    // Simular envío
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Resetear formulario
    form.value = {
      name: '',
      email: '',
      company: '',
      service: '',
      message: ''
    }
    
    alert('¡Mensaje enviado con éxito! Te contactaremos pronto.')
  } catch (error) {
    console.error('Error al enviar formulario:', error)
    alert('Error al enviar el mensaje. Inténtalo de nuevo.')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
/* Contacto section - sin spline */
</style>
