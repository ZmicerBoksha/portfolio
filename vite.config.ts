import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves project sites from /<repository-name>/.
// Change REPO_NAME below to your GitHub repository name (e.g. "portfolio").
const REPO_NAME = 'portfolio';

export default defineConfig({
  plugins: [react()],
  base: `/${REPO_NAME}/`,
});