import type { Fin, IdFin, Jauge } from './types';

export const FINS: Readonly<Record<IdFin, Fin>> = {
  desertion: {
    id: 'desertion',
    victoire: false,
    titre: 'Désertion',
    texte:
      'Toute l’équipe a démissionné le même matin. Ils élèvent des chèvres en Lozère. Ils t’ont laissé un post-it et la plante.',
  },
  syndicat: {
    id: 'syndicat',
    victoire: false,
    titre: 'Pot de départ',
    texte:
      'C’était le tien. Personne n’est venu. Solange a mangé les chips et repris les ballons, ils étaient loués.',
  },
  singularite: {
    id: 'singularite',
    victoire: false,
    titre: 'Singularité',
    texte:
      'Le code est devenu si mauvais qu’il a pris conscience de lui-même. Il s’est lu, et il a tout effacé.',
  },
  cobol: {
    id: 'cobol',
    victoire: false,
    titre: 'Retour au papier',
    texte:
      'Phoenix a été remplacé par une feuille scotchée sur la porte et un feutre. Tout marche mieux. On t’a demandé de rendre le feutre.',
  },
  powerpoint: {
    id: 'powerpoint',
    victoire: false,
    titre: 'Remplacé',
    texte:
      'La direction t’a remplacé par un PowerPoint de douze slides. Il coûte moins cher et il a davantage de leadership.',
  },
  reorg: {
    id: 'reorg',
    victoire: false,
    titre: 'Réorg',
    texte:
      'L’entreprise se réorganise. Ton poste est conservé. Toi, non. On t’offre un sac en toile.',
  },
  trone: {
    id: 'trone',
    victoire: true,
    titre: 'Promotion',
    texte:
      'Tu as signé. Le fauteuil est tiède. Tes cornes poussent un peu, Solange dit que c’est le stress.',
  },
  escalier: {
    id: 'escalier',
    victoire: true,
    titre: 'Sortie de secours',
    texte:
      'Tu es dehors. Il y a de l’air, des arbres et un silence immense. Puis 214 notifications Chlack.',
  },
  mutinerie: {
    id: 'mutinerie',
    victoire: true,
    titre: 'Mutinerie',
    texte:
      'L’équipe entière est descendue derrière toi par l’escalier. Vous avez emporté la machine à café. BigCorp n’a pas tenu la matinée.',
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
