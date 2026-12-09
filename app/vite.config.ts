import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' – funktioniert unter GitHub Pages (Unterpfad) und in der Capacitor-WebView.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { outDir: 'dist', sourcemap: false },
});
