import type { Fin, IdFin, Jauge } from './types';

export const FINS: Readonly<Record<IdFin, Fin>> = {
  desertion: {
    id: 'desertion',
    victoire: false,
    titre: 'Désertion',
    texte: 'Ils élèvent tous des chèvres en Lozère. Tu n’étais pas invité.',
  },
  syndicat: {
    id: 'syndicat',
    victoire: false,
    titre: 'Pot de départ',
    texte: 'Le tien. Personne n’est venu. Il restait des chips.',
  },
  singularite: {
    id: 'singularite',
    victoire: false,
    titre: 'Singularité',
    texte: 'Le code s’est vu dans un miroir. Il a effacé la prod.',
  },
  cobol: {
    id: 'cobol',
    victoire: false,
    titre: 'Retour au papier',
    texte: 'On réserve les salles au feutre. Ça marche mieux.',
  },
  powerpoint: {
    id: 'powerpoint',
    victoire: false,
    titre: 'Remplacé',
    texte: 'Par un PowerPoint. Il a plus de leadership.',
  },
  reorg: {
    id: 'reorg',
    victoire: false,
    titre: 'Réorg',
    texte: 'Ton poste existe toujours. Toi, moins.',
  },
  trone: {
    id: 'trone',
    victoire: true,
    titre: 'Promotion',
    texte: 'Tu as signé. Tes cornes poussent. C’est normal.',
  },
  escalier: {
    id: 'escalier',
    victoire: true,
    titre: 'Sortie de secours',
    texte: 'L’air frais. Le silence. 214 notifications.',
  },
  mutinerie: {
    id: 'mutinerie',
    victoire: true,
    titre: 'Mutinerie',
    texte: 'Toute l’équipe est partie avec toi. Et la machine à café.',
  },
};

const DEFAITES: Readonly<Record<Jauge, readonly [IdFin, IdFin]>> = {
  equipe: ['desertion', 'syndicat'],
  code: ['singularite', 'cobol'],
  direction: ['powerpoint', 'reorg'],
};

/** La fin dépend de la jauge vidée et de la profondeur atteinte. */
export function finDeDefaite(jauge: Jauge, etage: number): IdFin {
  const [haut, bas] = DEFAITES[jauge];
  return etage <= 4 ? haut : bas;
}
