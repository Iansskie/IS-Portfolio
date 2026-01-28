import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // This is the missing piece!

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // You MUST have this line here
  ],
})