import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'rename-index',
      generateBundle(options, bundle) {
        const indexHtml = bundle['index-website.html'];
        if (indexHtml) {
          indexHtml.fileName = 'index.html';
        }
      }
    }
  ],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    outDir: 'dist-website',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index-website.html')
      }
    }
  },
  base: '/'
});
