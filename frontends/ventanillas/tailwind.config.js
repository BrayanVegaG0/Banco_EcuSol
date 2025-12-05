/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ecusol: {
          primario: '#003366',    // Azul Banco Profundo
          secundario: '#D4AF37',  // Dorado Elegante
          fondo: '#F4F6F8',       // Gris azulado muy suave para fondos
          texto: '#1F2937',       // Gris oscuro para lectura
          rojo: '#DC2626',
          verde: '#16A34A',
           // AGREGADOS PARA SOLUCIONAR TU ERROR:
          'gris-claro': '#F3F4F6', // Gris muy suave para fondos
          'gris-oscuro': '#374151' // Gris oscuro para textos secundarios
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}