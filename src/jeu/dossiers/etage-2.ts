import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const LUXURE: readonly Dossier[] = [
  dossier(
    'maquette',
    'chloe',
    'La maquette impossible',
    'Chloé livre sa maquette : boutons en verre liquide, ombres qui suivent la lune, menu qui respire. Aucun navigateur ne sait afficher ça. Quand tu le dis, elle soupire que tu « manques cruellement d’ambition ».',
    [
      choix(
        'Coder 80 % du délire quand même',
        [-6, -13, 10],
        'Le menu respire. Les ventilateurs des clients aussi. Très fort.',
      ),
      choix(
        'Livrer un rectangle gris sans la prévenir',
        [-3, 9, -7],
        'Elle l’a découvert en démo. Elle a gardé le silence, et gravé quelque chose dans ton bureau.',
      ),
      choix(
        'Exiger une maquette faisable par des humains',
        [6, 5, -9],
        'Elle a mis « entourée de bourreaux » dans sa bio LinkedIn. 4 000 likes.',
      ),
    ],
  ),
  dossier(
    'flou',
    'fatou',
    'Le bouton légèrement flou',
    'La QA bloque la version de l’année : la bordure du bouton « Valider » serait floue d’un pixel, sur Chrome, en navigation privée, en penchant la tête. Le syndicat est prévenu pour « harcèlement visuel ».',
    [
      choix(
        'Présenter des excuses officielles au bouton',
        [8, 4, -10],
        'Cérémonie sobre. Le bouton a été net. La direction a filmé.',
      ),
      choix(
        'Passer en force et livrer quand même',
        [-11, -7, 11],
        'Un seul client s’est plaint du flou. C’est Fatou. Avec onze comptes différents.',
        { tous: 6 },
      ),
      choix(
        'Organiser une médiation RH de trois jours',
        [-8, 0, 7],
        'Conclusion du rapport : « Chacun a sa vérité, sauf le bouton. »',
      ),
    ],
  ),
  dossier(
    'rebranding',
    'cerise',
    'Le troisième nom du mois',
    'Phoenix s’appelle désormais « Fénix+ ». Avant-hier c’était « Roomly », et hier « Oui ». Il faut renommer 4 000 occurrences dans le code avant midi, parce que les mugs sont déjà imprimés.',
    [
      choix(
        'Tout renommer proprement, avec des tests',
        [-9, 7, 4],
        'Terminé à 11 h 58. À midi, Cerise annonce le retour à « Phoenix ».',
        { tous: 7 },
      ),
      choix(
        'Rechercher-remplacer sauvage sur tout le projet',
        [0, -13, 9],
        'Le mot « oui » a été remplacé partout. Plus aucun client ne peut accepter les conditions.',
      ),
      choix(
        'Ne rien changer et boire dans le mug',
        [8, 0, -10],
        'Personne n’a vérifié. Tu commences à comprendre comment marche cette entreprise.',
        { fonction: 'rose' },
      ),
    ],
  ),
  dossier(
    'avatar',
    'brandon',
    'La salle de réunion a des jambes',
    'Brandon revient d’une conférence sur le métavers, le seul participant c’était lui. Il veut un avatar 3D pour chaque salle, « avec des jambes, sinon c’est un manque de respect ».',
    [
      choix(
        'Coller une image avec des jambes',
        [0, -8, 12],
        'La salle Voltaire te regarde. Elle marche, la nuit, dans les logs.',
        { fonction: 'avatar' },
      ),
      choix(
        'Expliquer qu’une salle ne marche pas',
        [6, 0, -13],
        '« C’est exactement ce qu’on disait des chevaux. » La phrase n’a aucun sens. Il est applaudi.',
      ),
      choix(
        'Refiler le sujet à un groupe de travail',
        [-6, 0, 6],
        'Onze personnes, un an, 200 000 €. Conclusion : deux jambes.',
      ),
    ],
  ),
  dossier(
    'demo-vendue',
    'jeanEudes',
    'Vendu, donc terminé',
    'Vendredi, 17 h 15. Jean-Eudes a vendu une démo au plus gros client pour lundi 9 h. Rien n’existe. « Je leur ai montré ton Figma, ils croient que c’est en ligne. De rien. »',
    [
      choix(
        'Week-end hackathon pour tout le monde',
        [-15, -5, 14],
        'La démo passe. Karim a appelé sa fille « ticket » pendant tout le dîner de dimanche.',
        { tous: 14 },
      ),
      choix(
        'Faire défiler un PowerPoint en disant « clic »',
        [-3, -4, 10],
        'Le client a adoré. Il a demandé si le « clic » était en option.',
        { suite: { id: 'suite-demo', dans: 4 } },
      ),
      choix(
        'Envoyer Jean-Eudes se débrouiller seul',
        [11, 0, -14],
        'Il a improvisé quarante minutes sur la passion. Le client a signé. Il te déteste.',
        { tous: -4 },
      ),
    ],
  ),
];
