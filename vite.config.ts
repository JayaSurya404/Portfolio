import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ mode, isSsrBuild }) => ({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    target: 'es2022',
    cssCodeSplit: false,
    // Keep framework code cacheable across edits to the portfolio content.
    rollupOptions:
      mode === 'production' && !isSsrBuild
        ? {
            output: {
              manualChunks: { react: ['react', 'react-dom/client'], motion: ['motion/react'] },
            },
          }
        : {},
  },
}))
