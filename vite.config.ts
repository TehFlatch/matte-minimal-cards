import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    outDir: path.resolve(__dirname, '../../www'),
    emptyOutDir: false, // Critical: keeps your existing /config/www files intact
    sourcemap: false,
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: () => 'matte-minimal-cards.js',
    },
  },
});