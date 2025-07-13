import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Colores base para el dashboard
        'dashboard-bg': '#f9fafb',
        'card-bg': '#ffffff',
        'header-text': '#1f2937',
        'subtext': '#4b5563',
        'divider': '#e5e7eb',
        
        // Colores para estadísticas y tarjetas
        'purple': {
          500: '#8b5cf6',
          600: '#7c3aed',
        },
        'blue': {
          500: '#3b82f6',
          600: '#2563eb',
        },
        'green': {
          500: '#10b981',
          600: '#059669',
        },
        'orange': {
          500: '#f97316',
          600: '#ea580c',
        },
        'indigo': {
          900: '#312e81',
        },
        
        // Gradientes especiales
        'gradient-start': '#a855f7',
        'gradient-middle': '#6366f1',
        'gradient-end': '#3b82f6',
        
        // Colores para el hero
        'hero-purple': {
          400: '#c084fc',
          500: '#a855f7',
          900: '#4c1d95',
        },
        'hero-blue': {
          500: '#3b82f6',
          900: '#1e3a8a',
        },
        'hero-indigo': {
          500: '#6366f1',
          900: '#312e81',
        },
        'hero-emerald': {
          500: '#10b981',
        },
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'button': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'hero-button': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
} satisfies Config;