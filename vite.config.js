import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages serves this repo at https://khayenzel1.github.io/portfolio/,
// so production builds (and `vite preview`) need the /portfolio/ prefix.
// The dev server stays at the root.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/portfolio/' : '/',
  plugins: [vue()],
  server: { port: 5420 },
}))
