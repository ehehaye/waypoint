import { defineConfig } from 'vitest/config'
import os from 'os'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: `${os.homedir()}/workspace/nginx/html`,
  },
  server: {
    allowedHosts: true,
  },
  test: {
    environment: 'happy-dom',
    setupFiles: './src/test/setup.ts',
  },
})
