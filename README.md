# 🚀 Landing Page Futurista

Una landing page moderna y futurista para servicios de desarrollo de software y automatizaciones con n8n, construida con Nuxt 4 y TypeScript.

## ✨ Características

- **Diseño Futurista**: Efectos neón, glassmorphism y animaciones suaves
- **Responsive**: Optimizado para todos los dispositivos
- **TypeScript**: Tipado fuerte para mejor desarrollo
- **Componentes Modulares**: Arquitectura escalable y mantenible
- **Performance**: Optimizado para Core Web Vitals
- **SEO Ready**: Meta tags y estructura optimizada

## 🛠️ Stack Tecnológico

- **Framework**: Nuxt 4
- **Lenguaje**: TypeScript
- **Estilos**: TailwindCSS
- **Iconos**: Lucide Vue Next
- **Animaciones**: CSS personalizadas

## 🚀 Instalación

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar en desarrollo**:
   ```bash
   npm run dev
   ```

3. **Construir para producción**:
   ```bash
   npm run build
   ```

4. **Previsualizar producción**:
   ```bash
   npm run preview
   ```

## 📁 Estructura del Proyecto

```
landing-futurista/
├── app/
│   └── app.vue              # Componente principal
├── components/              # Componentes Vue
│   ├── HeroSection.vue
│   ├── ServicesSection.vue
│   ├── ServiceCard.vue
│   ├── ClientsSection.vue
│   ├── TestimonialCard.vue
│   ├── TechStackSection.vue
│   ├── TechCategory.vue
│   └── ContactSection.vue
├── assets/
│   └── css/
│       └── main.css         # Estilos globales
├── types/
│   └── index.ts            # Definiciones TypeScript
├── nuxt.config.ts          # Configuración Nuxt
├── tailwind.config.js      # Configuración Tailwind
└── package.json
```

## 🎨 Personalización

### Colores Neón
Los colores están definidos en `tailwind.config.js` y `assets/css/main.css`:

- `neon-blue`: #00f5ff
- `neon-purple`: #8b5cf6
- `neon-cyan`: #06ffa5
- `neon-pink`: #ff0080
- `neon-orange`: #ff6b35

### Animaciones
Las animaciones están definidas en `tailwind.config.js`:
- `fade-in`, `fade-in-up`, `fade-in-down`
- `slide-in-left`, `slide-in-right`
- `float`, `pulse-neon`, `glow`

## 📱 Responsive Design

- **Mobile First**: Diseño optimizado para móviles
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)
- **Grid Responsive**: Adaptable a diferentes tamaños de pantalla

## 🚀 Despliegue

### Vercel (Recomendado)
1. Conectar repositorio a Vercel
2. Configurar build command: `npm run build`
3. Deploy automático

### Netlify
1. Conectar repositorio a Netlify
2. Build command: `npm run build`
3. Publish directory: `.output/public`

### Servidor VPS
1. `npm run build`
2. Servir archivos desde `.output/public`

## 🔧 Desarrollo

### Estructura de Componentes
Cada componente sigue las mejores prácticas de Vue 3:
- Composition API con `<script setup>`
- TypeScript para tipado
- Props tipadas
- Estilos scoped

### Convenciones
- **Componentes**: PascalCase (ej: `HeroSection.vue`)
- **Props**: camelCase
- **Eventos**: kebab-case
- **Clases CSS**: kebab-case

## 📈 Performance

- **Lazy Loading**: Componentes cargados bajo demanda
- **Tree Shaking**: Solo código utilizado
- **Minificación**: CSS y JS optimizados
- **Imágenes**: Optimización automática

## 🎯 SEO

- Meta tags optimizados
- Estructura semántica HTML5
- Schema markup
- Sitemap automático

## 📞 Soporte

Para dudas o soporte, contacta a:
- Email: contacto@futurotech.com
- Teléfono: +1 (555) 123-4567

---

Desarrollado con ❤️ usando Nuxt 4 y TypeScript
