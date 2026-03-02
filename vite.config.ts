import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        // Minimize chunking for easier bundling
        manualChunks: undefined,
      },
    },
  },
  base: './', // Relative paths for embedding
  esbuild: {
    // Skip type checking during build for faster bundling
    logOverride: { 'this-is-undefined-in-esm': 'silent' }
  }
})
