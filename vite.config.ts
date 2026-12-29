import { defineConfig } from 'vite';
import path from 'path';

const isRelease = process.env.BUILD_TARGET === 'dist';

export default defineConfig({
  build: {
    outDir: isRelease
      ? path.resolve(__dirname, 'dist')
      : path.resolve(__dirname, '../../www'),
    emptyOutDir: isRelease, // Keeps /config/www intact during local HA builds; cleans dist/ on release builds
    sourcemap: false,
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: () => 'matte-minimal-cards.js',
    },
  },
});