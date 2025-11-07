import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    watch: {
      // Watch the dependency package for changes
      ignored: ['!**/node_modules/@my-scope/**']
    }
  },
  optimizeDeps: {
    // Exclude workspace dependencies from pre-bundling
    exclude: ['@my-scope/my-lib']
  }
});

