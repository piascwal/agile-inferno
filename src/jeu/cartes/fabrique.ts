import type { IdPersonnage } from '../apparences';
import type { Carte, Choix, Effets } from '../types';

/** Effets dans l'ordre des jauges à l'écran : équipe, code, direction. */
export type Triplet = readonly [equipe: number, code: number, direction: number];

type Options = Omit<Choix, 'texte' | 'effets' | 'replique' | 'siPerdu'>;

function effets([equipe, code, direction]: Triplet): Effets {
  return {
    ...(equipe && { equipe }),
    ...(code && { code }),
    ...(direction && { direction }),
  };
}

export function choix(texte: string, t: Triplet, replique: string, options: Options = {}): Choix {
  return { texte, effets: effets(t), replique, ...options };
}

/** Une chance sur deux, sans savoir ce qu'on risque. */
export function pari(
  texte: string,
  gagne: readonly [Triplet, string],
  perdu: readonly [Triplet, string],
  options: Options = {},
): Choix {
  return {
    ...choix(texte, gagne[0], gagne[1], options),
    siPerdu: { effets: effets(perdu[0]), replique: perdu[1] },
  };
}

export function carte(
  id: string,
  qui: IdPersonnage,
  texte: string,
  gauche: Choix,
  droite: Choix,
  options: Pick<Carte, 'urgente' | 'recrue'> = {},
): Carte {
  return { id, qui, texte, gauche, droite, ...options };
}
