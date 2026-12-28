import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: { include: ['tests/equilibrage.sim.ts'], reporters: ['verbose'], silent: false },
});
