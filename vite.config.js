import { defineConfig } from 'vite'

export default defineConfig({
  // 部署到任意静态托管（Vercel / Netlify / GitHub Pages）都可用
  server: { port: 5173, host: true },
})
