import { defineConfig } from 'vitest/config';

// Generators that read the TypeScript curriculum and write data files for the server (lib/).
export default defineConfig({ test: { include: ['scripts/gen/**/*.gen.ts'] } });
