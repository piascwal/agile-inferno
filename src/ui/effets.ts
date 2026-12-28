import { JAUGES, type Choix, type Effets } from '../jeu/types';
import { FLECHE_BAS, FLECHE_HAUT, ICONES, ICONES_JAUGE, NOMS_JAUGE } from './icones';

const PALIERS = [11] as const;

/** Une ou deux flèches selon l'ampleur. */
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

/** Le calme des collègues, même logique : une flèche vers le bas, ils craquent un peu plus. */
export function pastilleCalme(nerfs: number): string {
  if (nerfs === 0) return '';
  const sens = nerfs < 0 ? 'monte' : 'baisse';
  const fleche = nerfs < 0 ? FLECHE_HAUT : FLECHE_BAS;
  return `<span class="pastille calme ${sens}" aria-label="Calme ${sens}">${ICONES.calme}<span class="fleches">${fleche.repeat(ampleur(nerfs))}</span></span>`;
}

/** Tout ce qu'une réponse annonce, sur les jauges et sur les gens. */
export function annonce(effets: Effets, choix: Pick<Choix, 'nerfs' | 'tous'>): string {
  return pastilles(effets) + pastilleCalme((choix.nerfs ?? 0) + (choix.tous ?? 0));
}
