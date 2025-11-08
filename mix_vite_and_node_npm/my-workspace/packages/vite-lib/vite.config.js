import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: './src/index.ts',
      name: 'MyViteLib',
      fileName: (format) => `my-vite-lib.${format}.js`
    }
  }
});
