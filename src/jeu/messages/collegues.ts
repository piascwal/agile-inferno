import { choix, message } from '../dossiers/fabrique';
import type { Message } from '../types';

/** Un collègue tiré au sort t'écrit. {cible} désigne quelqu'un d'autre. */
export const RAGOTS: readonly Message[] = [
  message(
    'ragot-linkedin',
    'collegue',
    'Je dis ça, je dis rien, mais {cible} a mis « ouvert aux opportunités » sur LinkedIn. Et [il|elle] a acheté une chemise. Tu fais quoi ?',
    choix(
      'Rien, bonne chance à [lui|elle]',
      [4, 0, 0],
      'Trop tard, je l’ai dit à tout l’étage. Par discrétion.',
      { nerfs: -6 },
    ),
    choix(
      'Je préviens la direction',
      [-7, 0, 6],
      'Ah ouais. Ok. Je vais mieux cacher ma chemise, moi.',
      { nerfs: 20, rancune: true },
    ),
  ),
  message(
    'ragot-sieste',
    'collegue',
    'J’ai surpris {cible} en train de dormir dans les toilettes handicapés. Avec un oreiller. Un vrai. À son nom.',
    choix('Laisse dormir', [5, -2, 0], 'Je prends le créneau de 15 h, alors.', { nerfs: -12 }),
    choix(
      'Combien de temps, exactement ?',
      [-6, 2, 4],
      '47 minutes. J’ai chronométré. Je crois que cette boîte me change.',
      { nerfs: 16 },
    ),
  ),
  message(
    'ragot-done',
    'collegue',
    'Tu savais que {cible} passe tous ses tickets en « Terminé » sans les faire ? 100 % de vélocité. Zéro ligne de code. C’est presque beau.',
    choix(
      'Rouvre les tickets',
      [-3, 7, -3],
      '340 tickets rouverts. La courbe ressemble à un électrocardiogramme.',
      { nerfs: 14 },
    ),
    choix(
      'Surtout, ne touche à rien',
      [2, -7, 5],
      'La direction vient de citer [ce héros|cette héroïne] en exemple.',
    ),
  ),
  message(
    'ragot-compta',
    'collegue',
    'Ne répète pas : {cible} sort avec quelqu’un de la compta. On pourrait se faire rembourser des trucs. Beaucoup de trucs.',
    choix('On ne mélange pas', [2, 0, 3], 'Dommage, j’avais déjà déclaré un jacuzzi.'),
    choix(
      'Commence par ma chaise',
      [6, 0, -6],
      'Chaise passée. Et le jacuzzi aussi. On dit que c’est un serveur.',
    ),
  ),
  message(
    'restaurant',
    'collegue',
    'On va manger au kebab. Tu viens ? Attention, si tu viens, on ne pourra pas parler de toi.',
    choix('Je viens', [6, -3, -2], 'Ok. Du coup on n’a plus de sujet.', { tous: -5 }),
    choix('Pas le temps', [-4, 3, 2], 'Super, on a trouvé un sujet.'),
  ),
  message(
    'merge',
    'collegue',
    'J’ai mergé sans faire exprès une branche de 2017 dans la production. Elle s’appelle « test-ne-pas-merger ». Tout marche mieux. Je dis quoi ?',
    choix('Annule tout de suite', [-2, 5, -2], 'Annulé. Tout remarche moins bien. Ouf.'),
    choix('Dis que c’était prévu', [3, -6, 4], 'Ok. On m’a donné une prime. J’ai peur.'),
  ),
  message(
    'copier-coller',
    'collegue',
    'J’ai copié une solution de Stack Overflow. J’ai vu trop tard que j’avais copié la question.',
    choix('Prends la réponse', [0, 5, -2], 'La réponse, c’est « pareil, personne ? », en 2011.'),
    choix(
      'Livre la question',
      [3, -7, 2],
      'Livré. L’appli demande maintenant de l’aide aux utilisateurs.',
    ),
  ),
  message(
    'npm',
    'collegue',
    'Notre appli dépend d’une bibliothèque qui dépend d’un type au Nebraska qui vient d’annoncer sa retraite. Il élève des lapins. On fait quoi ?',
    choix('On réécrit sa bibliothèque', [-4, 7, -2], 'Fait. Elle dépend de lui aussi.', {
      tous: 4,
    }),
    choix('On lui achète un lapin', [4, -3, -3], 'Il a accepté. Il corrige un bug par carotte.'),
  ),
  message(
    'prime',
    'collegue',
    'Est-ce que c’est vrai que TA prime dépend du nombre d’heures qu’on ne se fait pas payer ? Question comme ça.',
    choix(
      'Oui',
      [-3, 0, 0],
      'Au moins c’est honnête. Je le mets sur l’imprimante, en 200 exemplaires.',
      { tous: 6 },
    ),
    choix('« C’est plus complexe que ça »', [-6, 0, 4], 'Donc oui. Merci chef.', { tous: 3 }),
  ),
];

/** Un collègue à bout. Il n'écrit que quand sa tension est haute. */
export const DETRESSES: readonly Message[] = [
  message(
    'detresse-plante',
    'collegue',
    'Je parle à la plante depuis ce matin. Elle a de bons arguments. Est-ce que je peux rentrer chez moi ?',
    choix('Rentre. Emmène la plante', [5, -4, -4], 'Merci. Elle dit merci aussi.', { nerfs: -40 }),
    choix('Finis d’abord ton ticket', [-6, 4, 2], 'La plante avait dit que tu dirais ça.', {
      nerfs: 18,
    }),
  ),
  message(
    'detresse-ecran',
    'collegue',
    'Je regarde le même point-virgule depuis deux heures. Je crois qu’il respire.',
    choix('Pause obligatoire', [4, -3, -2], 'D’accord. Je le laisse branché.', { nerfs: -32 }),
    choix('Compile-le et passe à la suite', [-4, 4, 1], 'Il a crié.', { nerfs: 16 }),
  ),
  message(
    'detresse-demission',
    'collegue',
    'J’ai écrit ma lettre de démission. J’en suis à la quatrième version. Bastien veut qu’on la relise en équipe. Dis-moi un truc gentil.',
    choix(
      'On a besoin de toi, pour de vrai',
      [5, 0, -2],
      'C’est la première phrase gentille depuis 2022. Je l’imprime.',
      { nerfs: -30 },
    ),
    choix('Il y a une faute ligne 3', [-6, 2, 0], 'Corrigée. Merci. Version 5, donc.', {
      nerfs: 22,
    }),
  ),
];

/** Un collègue trahi. Il prend son temps. */
export const VENGEANCES: readonly Message[] = [
  message(
    'vengeance-sait',
    'collegue',
    'Je sais que c’est toi qui as donné mon nom. J’ai gardé tous tes messages. Tous. Même celui sur Mme de Brisac et le poney.',
    choix(
      'Qu’est-ce que tu veux ?',
      [-3, 0, -5],
      'Ta place de parking, tes tickets-restaurant, et que tu dises bonjour. On est quittes.',
      { nerfs: -30 },
    ),
    choix(
      'Tu bluffes',
      [-4, 0, -11],
      'Ils sont projetés en salle du conseil. Mme de Brisac a demandé un agrandissement du poney.',
    ),
  ),
  message(
    'vengeance-commit',
    'collegue',
    'Tiens, j’ai retrouvé une vieille ligne à toi dans le code. Tu veux que je la corrige, ou que je mette juste ton nom à côté, en gros ?',
    choix(
      'Pardon pour l’autre jour',
      [3, 0, -4],
      'Ok. Je la corrige. Le mot « pardon » est encadré à la cafétéria.',
      { nerfs: -30 },
    ),
    choix(
      'Fais ton travail',
      [-5, -10, 0],
      'Fait. J’ai aussi fait un peu du tien. Tu verras, la nuit, vers 3 h.',
    ),
  ),
  message(
    'vengeance-pot',
    'collegue',
    'On organise un pot ce soir. Tout le monde vient. Tu n’es pas invité. Je voulais que ça vienne de moi.',
    choix(
      'Je paie les bouteilles',
      [5, 0, -3],
      'Toute l’équipe a trinqué. Pas à toi. Mais avec tes bouteilles.',
      { nerfs: -30, tous: -5 },
    ),
    choix('J’ai du travail de toute façon', [-9, 3, 2], 'On sait. C’est pour ça.', { tous: 5 }),
  ),
];
