import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: false,
    hmr: {
      clientPort: 443,
    },
    allowedHosts: '79d4aaf4-5c73-4767-8878-f32a0b8c9651-00-1rwoxomlnp7dh.pike.replit.dev',
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
