import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function disableLocalhostHmrFallback() {
  return {
    name: 'disable-localhost-hmr-fallback',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('/vite/dist/client/client.mjs')) return null
      // Prevent Vite's HMR client from falling back to ws(s)://localhost:4892,
      // which triggers Chrome's "access other apps/devices" Local Network prompt.
      let patched = code.replace(
        'const socketHost = `${__HMR_HOSTNAME__ || importMetaUrl.hostname}:${hmrPort || importMetaUrl.port}${__HMR_BASE__}`;',
        'const _hmrPort = hmrPort || importMetaUrl.port;\nconst socketHost = `${__HMR_HOSTNAME__ || importMetaUrl.hostname}${_hmrPort ? `:${_hmrPort}` : ""}${__HMR_BASE__}`;',
      )
      const startMarker = '  if (!hmrPort) {\n    fallback = () => {'
      const endMarker = '\n  }\n  socket = setupWebSocket(socketProtocol, socketHost, fallback);'
      const start = patched.indexOf(startMarker)
      const end = start !== -1 ? patched.indexOf(endMarker, start) : -1
      if (start !== -1 && end !== -1) {
        patched = patched.slice(0, start) + '  if (!hmrPort) {\n    fallback = () => {};' + patched.slice(end)
      }
      return patched !== code ? { code: patched, map: null } : null
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), disableLocalhostHmrFallback()],
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'framer-motion', 'lucide-react', 'lenis'],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['framer-motion', 'lenis'],
          icons: ['lucide-react'],
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 4892,
    strictPort: true,
    cors: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4892,
    strictPort: true,
    cors: true,
    allowedHosts: true,
  },
})
