import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `vite build --mode single` (npm run build:single) builds one self-contained bundle with no lazy
// chunks, for the single-file HTML export. A mode works the same on Windows, macOS and Linux.
export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  return {
    plugins: [react()],
    base: single ? './' : '/',
    build: single
      ? { outDir: 'dist-single', cssCodeSplit: false, assetsInlineLimit: 100_000_000, rolldownOptions: { output: { codeSplitting: false } } }
      : {},
  };
});
