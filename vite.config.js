import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: "/",
  server: {
    host: '127.0.0.1', // Forces IPv4 to fix localhost connection refused errors
    port: 5173,        // Explicitly sets the port
    strictPort: true,  // Stops Vite from switching to 5174 if 5173 is busy
  }
})