import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const GOURMANDISE: readonly Dossier[] = [
  dossier(
    'ia-partout',
    'brandon',
    'De l’IA, n’importe où',
    'Le conseil d’administration a vu un reportage sur l’IA. Il en faut dans Phoenix avant ce soir. Où, pour quoi faire ? « Peu importe. Il faut juste qu’on le sente. »',
    [
      choix(
        'Ajouter un faux « L’IA réfléchit… » de six secondes',
        [-3, -5, 15],
        'L’appli est plus lente et vaut trois fois plus cher. Les investisseurs pleurent de joie.',
        { fonction: 'ia' },
      ),
      choix(
        'Brancher une vraie IA sur la vraie base de données',
        [-5, -15, 11],
        'Elle a réservé toutes les salles jusqu’en 2040 et souhaite un entretien annuel.',
        { fonction: 'ia' },
      ),
      choix(
        'Répondre que réserver une salle, c’est un formulaire',
        [7, 3, -15],
        'Un silence. Quelqu’un a demandé si tu étais « contre le progrès, ou juste contre nous ».',
      ),
    ],
  ),
  dossier(
    'scope',
    'priscillia',
    'Douze petites choses en plus',
    'Priscillia a dit oui à douze demandes du client pendant le même appel, dont une boutique, un réseau social et « un truc avec des dauphins ». Le sprint finit jeudi, et elle a promis mercredi.',
    [
      choix(
        'Tout accepter et bâcler',
        [-12, -10, 14],
        'Onze fonctions empêchent la douzième de marcher. Les dauphins, eux, sont parfaits.',
        { tous: 11, fonction: 'confettis' },
      ),
      choix(
        'Supprimer les tickets pendant la nuit',
        [9, 5, -12],
        'Personne n’a remarqué. Sauf le client, qui avait déjà acheté un maillot.',
      ),
      choix(
        'Lui faire annoncer elle-même au client que c’est non',
        [3, 0, -8],
        'Elle est revenue avec quatorze demandes. Elle est désolée. Elle a dit oui à ta place.',
      ),
    ],
  ),
  dossier(
    'pizzas',
    'regis',
    'Les pizzas de la mort',
    '18 h 30. Régis débarque avec trois pizzas tièdes et un grand sourire. C’est le code universel : personne ne rentre avant 4 h du matin, et la nuit sera payée en fromage.',
    [
      choix(
        'Prendre une part et faire la nuit blanche',
        [-14, 9, 10],
        'Les bugs sont corrigés. À 3 h 40, Théo a demandé un câlin à l’imprimante.',
        { tous: 13 },
      ),
      choix(
        '« On rentre tous chez nous. Bon appétit. »',
        [13, -4, -12],
        'Il a mangé les trois pizzas, seul, en regardant la porte. Il s’en souviendra.',
        { tous: -9 },
      ),
      choix(
        'Exiger des heures supplémentaires payées',
        [8, 0, -14],
        'Le mot « payées » a été signalé aux Ressources Humaines comme propos déplacé.',
      ),
    ],
  ),
  dossier(
    'site-lourd',
    'theo',
    'La page de 800 Mo',
    'La page d’accueil contient trois lignes de texte et télécharge 800 Mo : quatre frameworks, une vidéo 4K et un moteur de jeu. Théo est très fier : « C’est comme ça qu’on code chez Google. » Il n’a jamais travaillé chez Google.',
    [
      choix(
        'Tout supprimer et garder les trois lignes',
        [-4, 14, -7],
        'La page charge en un dixième de seconde. Théo parle de « crime culturel ».',
      ),
      choix(
        'Ajouter une jolie barre de chargement',
        [3, -7, 6],
        'Un utilisateur l’a regardée onze minutes. Il a laissé cinq étoiles.',
      ),
      choix(
        'Laisser comme ça : le CTO trouve ça moderne',
        [-3, -11, 11],
        'Un téléphone a fondu à Limoges. L’avocat a une très belle voix.',
      ),
    ],
  ),
  dossier(
    'chouquettes',
    'solange',
    'Chouquettes et gel des salaires',
    'Les augmentations sont gelées cette année. En échange, la direction offre trois sacs de chouquettes industrielles. Solange, du sucre plein la bouche, rappelle que « le burn-out, c’est d’abord un choix ».',
    [
      choix(
        'Manger les chouquettes en silence',
        [-14, 0, 9],
        'Elles avaient un goût de carton et de renoncement. Tu en as repris.',
        { tous: 8 },
      ),
      choix(
        'Demander une vraie augmentation, devant tout le monde',
        [13, 0, -14],
        'Applaudissements. Ton badge ne marche plus à la cantine.',
        { tous: -7 },
      ),
      choix(
        'Poster un mème anonyme sur Chlack',
        [9, 0, -7],
        '312 rires. Le service informatique « enquête sur l’humour ».',
        { suite: { id: 'suite-meme', dans: 4 } },
      ),
    ],
  ),
];
