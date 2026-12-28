import type { IdPersonnage } from './apparences';
import { PERSONNAGES } from './personnages';
import type { Choix } from './types';

const VOYELLE = /^[aeiouyhàâéèêëîïôûù]/i;

function elide(mot: 'de' | 'que', nom: string): string {
  return VOYELLE.test(nom) ? `${mot.slice(0, -1)}’${nom}` : `${mot} ${nom}`;
}

/** Remplace {cible}, {de cible}, {que cible} et accorde [masculin|féminin]. */
export function habille(texte: string, cible: IdPersonnage | undefined): string {
  if (!cible) return texte;
  const { nom, feminin } = PERSONNAGES[cible];
  return texte
    .replaceAll('{cible}', nom)
    .replaceAll('{de cible}', elide('de', nom))
    .replaceAll('{que cible}', elide('que', nom))
    .replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, masculin: string, f: string) =>
      feminin ? f : masculin,
    );
}

export function habilleChoix(choix: Choix, cible: IdPersonnage | undefined): Choix {
  return {
    ...choix,
    texte: habille(choix.texte, cible),
    resultat: habille(choix.resultat, cible),
  };
}
