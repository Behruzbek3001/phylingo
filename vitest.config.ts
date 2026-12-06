import { defineConfig } from 'vitest/config';

// App unit tests only. The tutor server (server/) has its own tests: cd server && npm test.
export default defineConfig({
  test: { include: ['tests/**/*.test.ts'] },
});
