import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vercel 部署时使用根路径，否则使用 /qe/
const base = process.env.VERCEL ? '/' : (process.env.NODE_ENV === 'production' ? '/qe/' : '/')
const outDir = process.env.VERCEL ? 'dist' : '../public/qe'

export default defineConfig({
  plugins: [vue()],
  base,
  build: {
    outDir,
    emptyOutDir: true,
  },
  publicDir: 'public', // 确保 public 目录下的所有文件被复制到 dist
  server: {
    proxy: {
      '/api': {
        target: 'https://sisn113.cc',
        changeOrigin: true,
        secure: false
      },
      '/custom-payment': {
        target: 'https://sisn113.cc',
        changeOrigin: true,
        secure: false
      }
    }
  }
})
