import type { IdPersonnage } from '../apparences';
import type { Choix, Dossier, Effets, Message } from '../types';

/** Effets dans l'ordre des jauges à l'écran : équipe, code, direction. */
export type Triplet = readonly [equipe: number, code: number, direction: number];

type Extras = Omit<Choix, 'texte' | 'effets' | 'resultat'>;

export function effets([equipe, code, direction]: Triplet): Effets {
  return {
    ...(equipe && { equipe }),
    ...(code && { code }),
    ...(direction && { direction }),
  };
}

export function choix(texte: string, t: Triplet, resultat: string, extras: Extras = {}): Choix {
  return { texte, effets: effets(t), resultat, ...extras };
}

export function dossier(
  id: string,
  qui: IdPersonnage,
  titre: string,
  texte: string,
  liste: readonly Choix[],
  extras: Pick<Dossier, 'cible' | 'designation' | 'appel'> = {},
): Dossier {
  return { id, qui, titre, texte, choix: liste, ...extras };
}

export function message(
  id: string,
  de: Message['de'],
  texte: string,
  premier: Choix,
  second: Choix,
  extras: Pick<Message, 'recrue'> = {},
): Message {
  return { id, de, texte, choix: [premier, second], ...extras };
}
