import type { Attitude, Dossier } from '../types';
import { choix, dossier, effets } from './fabrique';

/** Le plan social, en trois épisodes. */
export const RUMEUR: Dossier = dossier(
  'plan-1',
  'nadege',
  'La rumeur',
  'Tout le monde en parle sur Chlack : un document intitulé « Projet Allègement » traînait sur l’imprimante du neuvième. Il y avait une liste. Il y avait des croix. L’équipe te demande si c’est vrai.',
  [
    choix(
      'Démentir : « Il n’y a aucun plan social »',
      [6, 0, 6],
      'Tout le monde respire. Tu as dit ça avec beaucoup d’assurance, pour quelqu’un qui ne sait rien.',
      { tous: -8, attitude: 'nie' },
    ),
    choix(
      'Aller demander discrètement à la direction',
      [0, 0, -7],
      '« Quel document ? » Mme de Brisac a fermé un tiroir avec son genou.',
      { attitude: 'enquete' },
    ),
    choix(
      'Laisser dire, ça va passer',
      [-9, 0, 0],
      'Ça n’est pas passé. Quelqu’un a ouvert un pari sur le nombre de croix.',
      { tous: 9, attitude: 'laisse' },
    ),
  ],
);

const DEBUTS: Readonly<Record<Attitude, string>> = {
  nie: 'Tu as juré à l’équipe qu’il n’y avait pas de plan social. Il y en a un. Il est même assez avancé.',
  enquete:
    'Tu avais raison de demander : le « Projet Allègement » existe, et on t’en parle parce que tu as posé la question.',
  laisse: 'La rumeur était vraie. Le « Projet Allègement » est presque bouclé.',
  prepare: '',
};

export function aveu(attitude: Attitude): Dossier {
  return dossier(
    'plan-2',
    'brisac',
    'Projet Allègement',
    `${DEBUTS[attitude]} Mme de Brisac compte sur ta discrétion : « Si vos équipes l’apprennent, je saurai que c’est vous. Je ne l’ai dit qu’à vous. Et à vos onze collègues. »`,
    [
      choix(
        'Prévenir l’équipe en secret',
        [11, 0, -11],
        'Ils savent. Ils se serrent les coudes, et ils mettent leur CV à jour.',
        { tous: -6, attitude: 'prepare' },
      ),
      choix(
        'Te taire et sourire',
        [-8, 0, 12],
        'Tu dis bonjour à des gens déjà rayés d’une liste. Tu le fais très bien. C’est inquiétant.',
        { attitude: 'nie' },
      ),
      choix(
        'Négocier : deux têtes de moins contre ton silence',
        [0, 0, -6],
        'Elle a barré quelques lignes au crayon. « Au crayon », a-t-elle répété.',
        { attitude: 'enquete' },
      ),
    ],
  );
}

/** Dernier épisode : il faut un nom. L'attitude passée adoucit ou aggrave le prix d'un refus. */
export function liste(attitude: Attitude): Dossier {
  const prepare = attitude === 'prepare';
  return dossier(
    'plan-3',
    'solange',
    'Il manque un nom sur la liste',
    `Solange a apporté des ballons. La liste du plan social est complète, à une ligne près : la tienne. « Un prénom, et on passe au gâteau ! »${prepare ? ' Dans l’open space, l’équipe attend. Tu les avais prévenus.' : ' Dans l’open space, personne ne sait encore rien.'}`,
    [
      choix(
        'Refuser de donner un nom',
        [prepare ? 18 : 10, 0, prepare ? -14 : -22],
        prepare
          ? 'Derrière toi, l’équipe entière a posé son badge sur la table. Solange a remballé ses ballons.'
          : '« Alors j’écris le tien au crayon. » Elle a gardé le gâteau.',
        { tous: -12 },
      ),
    ],
    {
      designation: {
        verbe: 'Donner',
        bon: {
          effets: effets([prepare ? -10 : -18, 0, 15]),
          resultat:
            '{cible} a reçu un carton, un ballon et une part de gâteau. Dessus, on avait écrit « Merci Kevin ».',
          depart: true,
          tous: prepare ? 8 : 18,
        },
      },
    },
  );
}
