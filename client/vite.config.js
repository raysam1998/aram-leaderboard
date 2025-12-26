import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    //TODO 1 : SETUP PROXY PORT TO 3000
    port: 4200,
  },
})

