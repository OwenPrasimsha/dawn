import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    outDir: path.resolve(__dirname, 'assets'),
    emptyOutDir: false,
    rollupOptions: {
      input: {
        main: './frontend/main.js',
      },
      output: {
        entryFileNames: 'main.js',
        assetFileNames: 'main.[ext]',
      },
    },
  },
});
