import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        entryFileNames: 'c1c14095cdf29c1ca6ad96132e478898/[name]-[hash].js',
        chunkFileNames: '4c974bf70546f62fe8c0c0cee4565be67e2821d1/[name]-[hash].js',
        assetFileNames: ({ name }) => {
          if (name && name.endsWith('.css')) {
            return 'f10e72ec4165372c56a1bf80dad99d11818e0bc9/[name]-[hash][extname]'
          }
          if (name && /\.(png|jpe?g|svg|gif|webp)$/.test(name)) {
            return 'ea74a0597df9aa0514d09f80712d7e5250409f44/[name]-[hash][extname]'
          }
          return '710da83d33e714f10087045f03ccf94bc31bbbe5/[name]-[hash][extname]'
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
