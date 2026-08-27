import { defineConfig } from 'vite';

// Relative asset URLs keep images and video working on GitHub Pages and other subpath deployments.
export default defineConfig({
  base: './',
});
