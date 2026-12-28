// Copie la version construite à la racine du dépôt, que GitHub Pages sert telle quelle.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';

const racine = new URL('..', import.meta.url);
const { version } = JSON.parse(readFileSync(new URL('package.json', racine), 'utf8'));

copyFileSync(new URL('dist/index.html', racine), new URL('index.html', racine));
for (const fichier of ['manifest.webmanifest', 'icone.svg']) {
  copyFileSync(new URL(`dist/${fichier}`, racine), new URL(fichier, racine));
}
writeFileSync(new URL('version.json', racine), `${JSON.stringify({ version })}\n`);
console.log(`Agile Inferno v${version} publié à la racine.`);
