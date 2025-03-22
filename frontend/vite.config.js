
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  
  // https://vite.dev/config/
  plugins: [react()],
  server: {
    port: 5192, 
    strictPort: true 
  }
})
