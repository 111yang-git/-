import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite 配置：M1 纯前端静态展示，暂无后端代理（M2 接后端时再加 proxy）
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false,
    watch: {
      // .tmp 里是 esbuild 二进制与测试产物，不参与热更新监视（避免 EBUSY 崩溃）
      ignored: ['**/.tmp/**', '**/dist/**', '**/server/**']
    },
    proxy: {
      // 后端 API 与上传封面静态资源
      '/api': { target: 'http://localhost:8090', changeOrigin: true },
      '/uploads': { target: 'http://localhost:8090', changeOrigin: true }
    }
  }
})
