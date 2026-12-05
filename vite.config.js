import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' + hash routing => works on Vercel, Netlify and GitHub Pages (any sub-path).
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
