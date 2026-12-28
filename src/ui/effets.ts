import { JAUGES, type Effets } from '../jeu/types';
import { FLECHE_BAS, FLECHE_HAUT, ICONES_JAUGE, NOMS_JAUGE } from './icones';

const PALIERS = [9, 18] as const;

/** Une, deux ou trois flèches selon l'ampleur. */
export function ampleur(valeur: number): number {
  const v = Math.abs(valeur);
  return v === 0 ? 0 : 1 + PALIERS.filter((p) => v > p).length;
}

/** Résumé visuel : une pastille par jauge touchée. */
export function pastilles(effets: Effets): string {
  return JAUGES.filter((j) => effets[j])
    .map((j) => {
      const v = effets[j] ?? 0;
      const n = ampleur(v);
      const sens = v > 0 ? 'monte' : 'baisse';
      return `<span class="pastille ${sens}" data-jauge="${j}" aria-label="${NOMS_JAUGE[j]} ${sens}">${ICONES_JAUGE[j]}<span class="fleches">${(v > 0 ? FLECHE_HAUT : FLECHE_BAS).repeat(n)}</span></span>`;
    })
    .join('');
}

export const PASTILLE_MYSTERE =
  '<span class="pastille mystere" aria-label="Effet inconnu">? ? ?</span>';
