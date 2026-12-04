import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three')) return 'vendor-three';
            if (id.includes('leaflet')) return 'vendor-leaflet';
            if (id.includes('firebase')) return 'vendor-firebase';
            if (id.includes('lucide-react')) return 'vendor-icons';
            if (id.includes('react-dom') || id.includes('react/')) return 'vendor-react';
          }
          if (id.includes('hcmPartyHistoryData') || id.includes('partyHistory')) return 'data-party-history';
          if (id.includes('hcmMasterEncyclopediaData')) return 'data-compendium';
        },
      },
    },
  },
  server: {
    host: true,
    port: Number(process.env.PORT || 3005),
    strictPort: true,
    open: false,
    proxy: {
      '/api': {
        target: 'http://localhost:3002',
        changeOrigin: true,
      },
    },
  },
});
