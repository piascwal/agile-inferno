import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
import { viteSingleFile } from 'vite-plugin-singlefile';

const { version } = JSON.parse(readFileSync('./package.json', 'utf8')) as { version: string };

// La page source vit dans src/ : l'index.html à la racine est la version construite,
// celle que GitHub Pages sert directement.
export default defineConfig({
  root: 'src',
  base: './',
  define: { __VERSION__: JSON.stringify(version) },
  build: { outDir: '../dist', emptyOutDir: true, assetsInlineLimit: 1_000_000 },
  plugins: [viteSingleFile()],
  test: { root: '.', include: ['tests/**/*.test.ts'] },
});
