import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// The 3D scene is lazy-imported in Hero.tsx, so three.js lands in its own async chunk.
export default defineConfig({ plugins: [react(), tailwindcss()], build: { chunkSizeWarningLimit: 1200 } })
