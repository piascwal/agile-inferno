import { tous, trouve } from './dom';

/** Du plus confortable au plus serré : portrait en grand, puis à côté du titre, puis texte réduit. */
const ESSAIS = [
  { compact: false, echelle: 1 },
  { compact: true, echelle: 1 },
  { compact: true, echelle: 0.94 },
  { compact: true, echelle: 0.88 },
  { compact: true, echelle: 0.83 },
] as const;

const deborde = (feuille: HTMLElement, propos: HTMLElement): boolean =>
  propos.offsetTop + propos.scrollHeight > feuille.clientHeight + 1 ||
  propos.scrollHeight > propos.clientHeight + 1;

/** Fait tenir le texte de chaque dossier affiché, quelle que soit la taille de l'écran. */
export function ajuste(racine: HTMLElement): void {
  for (const propos of tous(racine, '.propos')) {
    const dossier = propos.closest<HTMLElement>('.dossier');
    if (!dossier) continue;
    const feuille = trouve(dossier, '.feuille');
    for (const { compact, echelle } of ESSAIS) {
      dossier.classList.toggle('compact', compact);
      dossier.style.setProperty('--echelle', String(echelle));
      if (!deborde(feuille, propos)) break;
    }
  }
}
