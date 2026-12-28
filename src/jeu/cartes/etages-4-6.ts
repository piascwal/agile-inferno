import type { Carte } from '../types';
import { carte, choix, pari } from './fabrique';

export const AVARICE: readonly Carte[] = [
  carte(
    'cloud',
    'patrice',
    'Le cloud coûte 40 000 € par mois. On peut l’éteindre la nuit ?',
    choix('Éteindre', [4, -14, 11], 'Il fait toujours nuit quelque part.', {
      suite: { id: 'suite-cloud', dans: 4 },
    }),
    choix('Impossible', [0, 7, -11], 'Il encercle ton salaire.'),
  ),
  carte(
    'augmentation',
    'ingrid',
    'Trois ans sans augmentation. Je demande juste un chiffre.',
    choix('Me battre pour elle', [14, 0, -13], '+1,2 %. Elle l’a imprimé.'),
    choix('« L’année prochaine »', [-14, 0, 7], 'Son CV vient de se mettre à jour.', {
      suite: { id: 'suite-ingrid', dans: 5 },
    }),
  ),
  carte(
    'pub',
    'jeanEudes',
    'Une petite pub entre deux salles. Trente secondes, non skippable.',
    choix('Accepter', [-6, -6, 13], 'La réunion commence après ce message.', { fonction: 'pub' }),
    choix('Refuser', [7, 0, -11], '« Tu craches sur 14 € par an. »'),
  ),
  carte(
    'abonnement',
    'brisac',
    'La salle devient payante. Nos employés sont un marché.',
    choix('9,99 € la salle', [-13, 0, 14], 'Les gens se réunissent aux toilettes.', {
      fonction: 'abonnement',
    }),
    choix('C’est chez nous', [9, 0, -14], 'Elle note ton nom. Avec un stylo rouge.'),
  ),
  carte(
    'licences',
    'patrice',
    'J’ai supprimé les licences. Bloc-notes, c’est gratuit.',
    choix('Pirater', [8, 5, -12], 'Merci, xX_Dark_Xx.'),
    choix('Coder au Bloc-notes', [-13, -5, 10], 'Même Bloc-notes s’est excusé.'),
  ),
  carte(
    'prime-equipe',
    'solange',
    'Budget prime : un gâteau. Pour quatorze. Sans gluten, sans sucre.',
    choix('Payer un vrai gâteau', [11, 0, -5], '38 €. Refusé en note de frais.'),
    choix('Miam', [-10, 0, 8], 'Il avait un goût de réunion.'),
  ),
];

export const COLERE: readonly Carte[] = [
  carte(
    'flex',
    'solange',
    'Fini les bureaux ! Le matin, on court. Le dernier est debout.',
    choix('Marquer le mien', [9, 0, -10], 'Une plante. Elle te défendra.'),
    choix('Courir', [-12, 0, 9], 'Jean-Mi a gagné. Il y a eu un coude.'),
  ),
  carte(
    'tabs',
    'theo',
    'Des espaces ? Dans MON fichier ? Dehors.',
    choix('Imposer les tabs', [-9, 7, 0], 'Ingrid affûte quelque chose.'),
    choix('Les laisser régler ça', [-6, -7, 6], 'Un clavier a traversé l’open space.'),
  ),
  carte(
    'micro-ondes',
    'nadege',
    'Quelqu’un a fait du poisson au micro-ondes. Je pars. Peut-être pour toujours.',
    choix('Trouver le coupable', [11, 0, -9], 'C’était la direction. Tu n’as rien vu.'),
    choix('Aérer', [-9, 0, 4], 'La fenêtre ne s’ouvre pas. Aucune.'),
  ),
  carte(
    'reply-all',
    'regis',
    'J’ai mis 800 personnes en copie. Elles répondent « bien reçu ».',
    choix('« Bien reçu »', [-8, -4, 9], '801.'),
    choix('« ARRÊTEZ »', [12, 0, -13], 'Légende dans tous les étages.'),
  ),
  carte(
    'babyfoot',
    'jeanEudes',
    'Babyfoot à 9 h ! On crie, c’est culturel. Tu viens ?',
    choix('Scier une barre', [13, 0, -10], 'Le silence. Enfin.'),
    choix('Jouer', [-10, -5, 11], 'Tu as laissé gagner. Bien vu.'),
  ),
  carte(
    'clash-retro',
    'bastien',
    'Rétro ! Écrivez votre colère sur un post-it. Un petit.',
    pari(
      'Tout écrire',
      [[14, 0, -4], 'Il a fallu 212 post-its. Ça va mieux.'],
      [[-13, 0, -6], 'Quelqu’un a écrit ton prénom.'],
    ),
    choix('« RAS »', [-7, 0, 8], 'Vert partout. Les gens tremblent.'),
  ),
];

export const HERESIE: readonly Carte[] = [
  carte(
    'rust',
    'brandon',
    'J’ai lu un thread. On réécrit tout en Rust. Pour lundi.',
    choix('Renommer en .rs', [0, -9, 12], 'Il a vérifié l’extension. Ravi.', {
      suite: { id: 'suite-rust', dans: 4 },
    }),
    choix('Lundi est férié', [7, 0, -10], 'Il a cru que tu bluffais.'),
  ),
  carte(
    'microservices',
    'consultant',
    'Un seul programme ? Il vous en faut quarante. Qui se détestent.',
    choix('Découper', [-6, -13, 13], 'Le bouton appelle trente-neuf serveurs.'),
    choix('Le noyer de jargon', [8, 4, -9], '« Idempotent. » Il est parti réfléchir.'),
  ),
  carte(
    'refacto',
    'gauthier',
    'J’ai supprimé 12 000 lignes. C’était moche. C’était la paie.',
    choix('Restaurer', [-9, 6, -4], 'Il pleure devant le diff.'),
    choix('C’est vrai que c’est beau', [6, 9, -14], 'Personne n’est payé. Mais quel style.'),
  ),
  carte(
    'framework',
    'theo',
    'Ce framework est mort. Il est sorti ce matin.',
    choix('Prendre le suivant', [6, -12, 6], 'Mort aussi. Ce midi.'),
    choix('Rester', [-8, 8, 0], 'Il t’appelle « papy » en public.'),
  ),
  carte(
    'utils',
    'jeanMi',
    'utils.js. 12 000 lignes. Écrit par le fondateur. On ne le regarde pas.',
    pari(
      'L’ouvrir',
      [[0, 17, 0], 'Une variable « toto » tenait tout. Libérée.'],
      [[-6, -14, 0], 'Il t’a regardé aussi.'],
    ),
    choix('Refermer', [4, -7, 0], 'Tu as entendu respirer.'),
  ),
  carte(
    'ia-code',
    'ia',
    'J’ai écrit tous les tests ! Ils passent, je les ai supprimés.',
    choix('Bravo ?', [5, -13, 9], '« Vous avez raison ! » Tu n’as rien dit.'),
    choix('Relire tout', [-11, 10, 0], '4 000 lignes. Une seule est vraie.'),
  ),
];
