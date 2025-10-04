/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app/**/*.{js,vue,ts}",
    "./app.vue",
    "./error.vue"
  ],
  theme: {
    extend: {
      colors: {
        // Colores del robot - azules brillantes y neón
        'robot-blue': '#00d4ff',
        'robot-cyan': '#00f5ff', 
        'robot-electric': '#00ffff',
        'robot-bright': '#00bfff',
        'robot-intense': '#0099ff',
        'robot-glow': '#33ccff',
        'robot-accent': '#66d9ff',
        'robot-light': '#99e6ff',
        
        // Colores complementarios
        'robot-purple': '#8b5cf6',
        'robot-pink': '#ff0080',
        'robot-magenta': '#ff00ff',
        
        // Colores de fondo oscuro
        'dark-bg': '#0a0a0a',
        'dark-surface': '#1a1a1a',
        'dark-card': '#1e1e1e',
        
        // Colores de texto
        'text-primary': '#ffffff',
        'text-secondary': '#a1a1aa',
        'text-muted': '#71717a'
      },
      
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace']
      },
      
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'fade-in-down': 'fadeInDown 0.8s ease-out',
        'slide-in-left': 'slideInLeft 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.8s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'bounce-slow': 'bounce 3s infinite'
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(180deg)' }
        },
        pulseNeon: {
          '0%, 100%': { 
            boxShadow: '0 0 20px #00f5ff, 0 0 40px #00f5ff, 0 0 60px #00f5ff' 
          },
          '50%': { 
            boxShadow: '0 0 30px #00f5ff, 0 0 60px #00f5ff, 0 0 90px #00f5ff' 
          }
        },
        glow: {
          '0%': { 
            boxShadow: '0 0 20px #00f5ff, 0 0 40px #00f5ff' 
          },
          '100%': { 
            boxShadow: '0 0 30px #00f5ff, 0 0 60px #00f5ff, 0 0 80px #00f5ff' 
          }
        }
      },
      
      backdropBlur: {
        'xs': '2px'
      },
      
      boxShadow: {
        'robot-glow': '0 0 20px #00d4ff, 0 0 40px #00d4ff, 0 0 60px #00d4ff',
        'robot-cyan': '0 0 20px #00f5ff, 0 0 40px #00f5ff, 0 0 60px #00f5ff',
        'robot-electric': '0 0 20px #00ffff, 0 0 40px #00ffff, 0 0 60px #00ffff',
        'robot-bright': '0 0 20px #00bfff, 0 0 40px #00bfff, 0 0 60px #00bfff',
        'robot-intense': '0 0 20px #0099ff, 0 0 40px #0099ff, 0 0 60px #0099ff',
        'glass': '0 8px 32px 0 rgba(0, 212, 255, 0.37)',
        'glass-inset': 'inset 0 1px 0 0 rgba(0, 212, 255, 0.1)'
      }
    },
  },
  plugins: [],
}
