import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Target the GitHub Pages project site path to avoid 404s when the trailing slash is missing
  base: '/PortfolioPage/',
  build: {
    // The portfolio, one page per main project, and the playable Portfolio Town at /game/
    rollupOptions: {
      input: ['index.html', 'projects/finflow/index.html', 'projects/agentops/index.html', 'projects/nexus/index.html', 'projects/ai-news/index.html', 'game/index.html'],
    },
  },
});
