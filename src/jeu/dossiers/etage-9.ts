import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const TRAHISON: readonly Dossier[] = [
  dossier(
    'pivot',
    'brisac',
    'Le pivot écologique',
    'Après des mois de nuits blanches pour « la survie de l’entreprise », Mme de Brisac annonce que Phoenix est abandonné pour un grand virage écologique. Elle l’annonce depuis un hélicoptère.',
    [
      choix(
        'Continuer Phoenix en secret',
        [12, 6, -13],
        'L’équipe ne s’est jamais autant amusée. Officiellement, vous êtes un potager.',
        { tous: -10 },
      ),
      choix(
        'Applaudir le pivot',
        [-16, 0, 13],
        'L’open space a vu tes mains bouger. Il ne les oubliera pas.',
        { tous: 13 },
      ),
      choix(
        'Renommer Phoenix « Phoenix Vert »',
        [-3, -4, 9],
        'Même code, avec une feuille. Subvention européenne de deux millions.',
      ),
    ],
  ),
  dossier(
    'remplacement',
    'brandon',
    'L’IA ne mange pas',
    'Brandon a fait le calcul : l’IA remplacerait toute ton équipe et ne prend pas de tickets-restaurant. Il te demande de noter chaque collègue de 1 à 10, « sans enjeu, c’est pour un graphique ».',
    [
      choix(
        'Mettre 10 à tout le monde',
        [14, 0, -14],
        '« Tu manques de sens critique. » Tu as reçu un 4.',
        { tous: -7 },
      ),
      choix(
        'Jouer le jeu et noter honnêtement',
        [-16, 0, 13],
        'Le graphique a été projeté à la cantine. Avec les prénoms.',
        { tous: 16 },
      ),
      choix('Noter Brandon', [13, 0, -12], 'Tu lui as mis 3. L’IA lui avait mis 2.', { tous: -8 }),
    ],
  ),
  dossier(
    'ransom-conges',
    'priscillia',
    'Les vacances décalées à 2031',
    'Le comité veut annuler les congés {de cible}, posés depuis un an. Nouvelle date proposée : 2031. « Le produit a besoin de [lui|elle]. Dis-lui que c’est une marque de confiance. »',
    [
      choix(
        'Refuser : les congés sont validés',
        [13, -4, -13],
        '{cible} t’envoie une carte postale. Il y a la mer dessus. Tu avais oublié la mer.',
        { nerfs: -35 },
      ),
      choix(
        'Annoncer la « marque de confiance »',
        [-15, 4, 12],
        '{cible} a déchiré ses billets devant toi. Très lentement. Dans le sens de la longueur.',
        { nerfs: 36, rancune: true },
      ),
      choix(
        'Proposer des vacances en visio',
        [-10, 0, 8],
        '[Il|Elle] a mis un fond d’écran de plage, et n’a rien dit pendant huit jours.',
        { nerfs: 22 },
      ),
    ],
    { cible: true },
  ),
  dossier(
    'actionnaires',
    'brisac',
    'À quoi sert Phoenix ?',
    'Un actionnaire a posé une question que personne n’avait jamais posée : « À quoi sert Phoenix ? » Quarante personnes te regardent. Régis fait semblant de chercher un stylo.',
    [
      choix(
        '« À réserver une salle de réunion »',
        [7, 0, -14],
        'Un très long silence. Puis quelqu’un : « On a investi onze millions dans un tableau blanc ? »',
      ),
      choix(
        '« À disrupter la spatialité collaborative »',
        [-7, -4, 15],
        'Ovation. L’action prend 9 %. Tu ne sais toujours pas ce que tu as dit.',
      ),
      choix(
        '« Régis, tu veux répondre ? »',
        [12, 0, -9],
        'Il a parlé quatorze minutes. Il a conclu sur l’importance des stylos.',
        { tous: -6 },
      ),
    ],
  ),
  dossier(
    'bouc-emissaire',
    'regis',
    'Ton nom sur la slide',
    'Régis a préparé la présentation du comité. Slide 1 : les réussites de Régis. Slide 2 : les erreurs. Il y a ta photo. « Ne le prends pas mal, c’est juste que ton nom rentrait bien dans la case. »',
    [
      choix(
        'Remplacer ta photo par la sienne',
        [11, 0, -10],
        'Il l’a découvert en direct. Il a dit : « Belle photo », puis plus rien.',
      ),
      choix(
        'Encaisser',
        [-9, 0, 9],
        '« Quel esprit d’équipe ! » L’équipe, elle, a surtout vu un tapis.',
        { tous: 5 },
      ),
      choix(
        'Ajouter une slide 3 avec tous ses mails',
        [14, 0, -16],
        'Quarante-deux mails. Le comité a demandé du pop-corn. Puis ton départ.',
        { tous: -8 },
      ),
    ],
  ),
];
