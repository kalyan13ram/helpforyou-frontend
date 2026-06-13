import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// import sitemap from 'vite-plugin-sitemap';

export default defineConfig({
  plugins: [
    react(),

    // sitemap({
    //   hostname: 'https://yourdomain.com',
    //   dynamicRoutes: routes,
    //   changefreq: 'weekly',
    //   priority: 0.8,
    //   lastmod: new Date().toISOString(),
    // }),
  ],

  server: {
    proxy: {
      '/api': 'http://localhost:5000'
    }
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom']
        }
      }
    }
  }
});