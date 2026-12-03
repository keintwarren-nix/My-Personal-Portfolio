import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Note: For GitHub Pages under a subpath (e.g., https://<user>.github.io/<repo>/),
// set `base: '/My-Personal-Portfolio/'` before building.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
