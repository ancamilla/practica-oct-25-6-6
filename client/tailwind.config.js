/** @type {import('tailwindcss').Config} */
import flowbitePlugin from 'flowbite/plugin';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/flowbite-react/**/*.js' // Asegúrate de que este camino es correcto
  ],
  theme: {
    extend: {
      fontFamily: {
        nimbus: ['nimbus', 'sans-serif'],
        inter: ['Inter', 'sans-serif']
        // sans: ['nimbus', 'Inter']
      },
      animation: {
        pulse: 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite'
      },
      keyframes: {
        pulse: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 }
        }
      },
      colors: {
        google: '#4285F4',
        facebook: '#1877F2',
        twitter: '#000000',
        //magenta: '#a8136c',
        //aquaMarine: '#73c3bc',
        magenta:'#fd6608', // Color modificado a un tono naranja para aplicar en toda la app
        aquaMarine: '#00bcf1', // Color modificado a un tono azul para aplicar en toda la app
        yellow: '#ffc24d',
        gray: '#b0adaf',
        primary: '#163E73', // Azul
        primaryLight: '#c1ccd9', // Azul
        primaryDark: '#0F3759', // Azul oscuro
        secondaryLight: '#ba295e', // Rosa cálido
        secondary: '#a31247', // Rosa cálido
        secondaryDark: '#771a3c', // Rosa cálido oscuro
        white: '#FFFFFF', // Blanco slate
        black: '#333333', // Negro slate
        light: '#F1F1F1', // Gris claro slate
        extraLight: '#f8fafc', // Gris claro slate
        medium: '#B0B0B0', // Gris medio slate
        dark: '#555555', // Gris oscuro slate
        danger: '#db726f', // Danger
        dangerDark: '#df322c', // Danger
        success: '#85c385', // Success
        successDark: '#32c532', // Success
        warningLight: '#f0dca9', // Warning
        warning: '#f0d180', // Warning
        warningDark: '#f0bc32' // Warning
      }
    }
  },
  plugins: [
    flowbitePlugin // Agrega el plugin de Flowbite
  ]
};
