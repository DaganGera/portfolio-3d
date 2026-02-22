import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  esbuild: {
    drop: ['console', 'debugger'],
  },
  build: {
    target: 'esnext', // Assume modern browsers for best performance with 3D
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core': ['three'],
          'three-fiber': ['@react-three/fiber'],
          'three-drei': ['@react-three/drei'],
          'react-vendor': ['react', 'react-dom', 'zustand']
        },
      },
    },
    chunkSizeWarningLimit: 1500, // Three.js can be large, increase warning limit
  }
})
