import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // firebase.json serves the "build" folder.
  build: { outDir: 'build' },
});
