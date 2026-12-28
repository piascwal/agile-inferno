import { choix, message } from '../dossiers/fabrique';
import type { Message } from '../types';

/** Les décisions passées reviennent sonner à ta porte. */
export const SUITES: readonly Message[] = [
  message(
    'suite-cle',
    'patrice',
    'Je regarde la facture du cloud. Quelqu’un a miné 18 000 € de crypto depuis notre compte, et quelqu’un a changé la clé juste après. Tu connais ce quelqu’un ?',
    choix(
      'C’est moi, j’ai couvert Kévin',
      [6, 0, -11],
      'La franchise, c’est bien. La Finance préfère quand même les 18 000 €.',
    ),
    choix(
      'Aucune idée. Un pirate russe ?',
      [-6, -5, 3],
      'Je mets « pirate russe, 18 000 € ». Il me faut juste sa signature.',
      { tous: 4 },
    ),
  ),
  message(
    'suite-demo',
    'jeanEudes',
    'Le client a A-DO-RÉ ton PowerPoint. Il demande pourquoi le bouton ne fait rien quand il clique sur la photo du bouton. Il a imprimé la photo.',
    choix(
      'On développe le vrai, cette nuit',
      [-9, 6, 5],
      'Génial ! Je lui dis que c’était prévu depuis le début. J’ai déjà ma prime.',
      { tous: 9 },
    ),
    choix(
      'Dis-lui d’appuyer plus fort',
      [4, 0, -8],
      'Il a cassé sa table. Il dit que l’expérience est « très immersive ».',
    ),
  ),
  message(
    'suite-meme',
    'solange',
    'Hello ! Ton mème est trop rigolo ! On a retrouvé son auteur grâce à la faute d’orthographe. On se voit à 14 h pour en rire ? Prends tes affaires.',
    choix(
      'J’assume',
      [9, 0, -10],
      'Tu as été applaudi jusqu’à l’ascenseur. Rassieds-toi, c’était un avertissement.',
      { tous: -5 },
    ),
    choix(
      '« C’est une IA qui l’a fait »',
      [-3, 0, -3],
      'L’IA a été convoquée. Elle a tout avoué, avec des excuses en trois parties.',
    ),
  ),
  message(
    'suite-japon',
    'client',
    'KONNICHIWA. LE JAPON EST FERMÉ LA NUIT ? VOTRE NUIT EST NOTRE JOUR. NOUS AVONS TENU 40 RÉUNIONS DEBOUT, DANS LE NOIR.',
    choix(
      'Rallumer les serveurs',
      [0, 5, -6],
      'LA LUMIÈRE EST REVENUE. DEUX STAGIAIRES S’ÉTAIENT ORGANISÉS EN TRIBU.',
    ),
    choix(
      'Proposer de déplacer le Japon',
      [3, 0, -9],
      'NOTRE GOUVERNEMENT ÉTUDIE VOTRE PROPOSITION. ELLE EST TRÈS MAL REÇUE.',
    ),
  ),
  message(
    'suite-rust',
    'brandon',
    'Bro, je fais visiter le code Rust à des investisseurs dans dix minutes. Tu m’ouvres un fichier ? Un beau. Avec du Rust dedans.',
    choix(
      'Ouvrir la documentation de Rust',
      [0, 0, 7],
      'Ils ont trouvé ça « très clair ». Ils demandent qui a écrit ça. J’ai dit moi.',
    ),
    choix(
      'Tout avouer',
      [4, 3, -10],
      'J’ai dit que c’était du « Rust invisible ». Ils ont doublé leur mise. Mais je suis blessé.',
    ),
  ),
  message(
    'suite-logs',
    'karim',
    'Hier soir, au bar, j’ai peut-être parlé des 40 Go de cartes bancaires à quelqu’un de très sympa. Il avait un micro. Et une émission.',
    choix(
      'Appeler l’émission et tout dire',
      [3, 5, -11],
      'Tu passes à 20 h 30. Ils ont flouté ton visage, mais pas ton badge.',
    ),
    choix(
      '« C’était un exercice »',
      [-5, -4, -4],
      '« 40 Go d’exercice », c’est le titre du reportage. Il est très bien monté.',
    ),
  ),
  message(
    'suite-vert',
    'regis',
    'Comme tous nos indicateurs sont au vert, le comité donne la moitié de ton budget à un projet en difficulté. Le tien était en difficulté, non ?',
    choix(
      'Repasser l’indicateur en rouge',
      [3, 2, -9],
      'Trop tard, c’est imprimé. Et encadré. Dans le hall.',
    ),
    choix(
      'Se débrouiller avec la moitié',
      [-9, -4, 5],
      'C’est ce que j’ai dit au comité : « Ils adorent les contraintes. »',
      { tous: 9 },
    ),
  ),
];
