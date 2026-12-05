import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Custom domain (www.airpglobal.com via public/CNAME), so the GitHub Pages base is the root.
export default defineConfig({
  base: '/',
  plugins: [react()],
  ssr: { noExternal: true },
  // Safari 16 in the list makes the minifier emit both backdrop-filter and its -webkit- twin.
  build: { target: 'es2022', cssTarget: ['chrome111', 'firefox114', 'safari16.4'], chunkSizeWarningLimit: 1400 },
});
