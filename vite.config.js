// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom', // Importante para pruebas de DOM
    setupFiles: './setupTests.js', // Archivo de configuración adicional
  },
});
