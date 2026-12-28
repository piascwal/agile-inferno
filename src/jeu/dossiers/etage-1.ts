import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const LIMBES: readonly Dossier[] = [
  dossier(
    'bienvenue',
    'regis',
    'Bienvenue en enfer',
    'Tu es le nouveau Tech Lead de Phoenix, une appli pour réserver des salles de réunion. Tes trois prédécesseurs ont tenu quatre mois à eux trois. La direction croit très fort en toi. Tu la livres quand ?',
    [
      choix(
        '« Dans trois mois, comme écrit dans le contrat »',
        [6, 0, -10],
        'Régis éclate de rire. Puis il comprend que tu étais sérieux, et il prend des notes.',
      ),
      choix(
        '« Vendredi. » Tu n’as pas encore vu le code',
        [-8, -4, 12],
        'La date part au comité dans la minute. L’équipe l’apprend par la newsletter.',
        { tous: 8 },
      ),
      choix(
        '« Il leur est arrivé quoi, à mes prédécesseurs ? »',
        [4, 0, -6],
        '« Ils ont choisi de se réinventer. » Il y a encore une chaussure sous ton bureau.',
      ),
    ],
  ),
  dossier(
    'cle-api',
    'kevin',
    'La clé AWS dans le README',
    'Kévin a collé la clé AWS de production dans le README public, « pour simplifier l’onboarding ». En 42 secondes, des bots ont miné 18 000 € de crypto sur le compte de la boîte.',
    [
      choix(
        'Révoquer toutes les clés et tout avouer',
        [2, 9, -13],
        'La faille est fermée. La Finance t’envoie la facture, avec un smiley.',
      ),
      choix(
        'Changer la clé en douce et ne rien dire',
        [-3, -6, 4],
        'Personne n’a rien vu. Sauf l’équipe, qui sait maintenant comment tu travailles.',
        { suite: { id: 'suite-cle', dans: 4 } },
      ),
      choix(
        'Laisser le stagiaire porter le chapeau',
        [-13, 0, 9],
        'Il a 21 ans et une convocation RH. Il t’a remercié pour ton soutien.',
        { tous: 8 },
      ),
    ],
  ),
  dossier(
    'daily',
    'bastien',
    'Le daily de 1 h 45',
    'Le daily de quinze minutes dure 1 h 45. On est debout, Jean-Mi a posé un genou à terre, et Bastien propose de « prendre cinq minutes pour parler de la durée du daily ».',
    [
      choix(
        'Couper court : quinze minutes, chronomètre en main',
        [9, 0, -8],
        'Bastien pleure en silence dans la salle des post-its. Tout le monde va mieux.',
        { tous: -5 },
      ),
      choix(
        'Laisser faire, ça le rend heureux',
        [-10, -4, 7],
        'Fin à 11 h 20. La direction adore : « Quelle équipe qui communique ! »',
        { tous: 7 },
      ),
      choix(
        'Créer un deuxième daily pour préparer le premier',
        [-13, 0, 13],
        'C’était une blague. Il a envoyé l’invitation. Récurrente. Jusqu’en 2031.',
        { tous: 10 },
      ),
    ],
  ),
  dossier(
    'fondateur',
    'jeanMi',
    'Le code du fondateur',
    'Il faut modifier utils.js : 12 000 lignes écrites par le PDG quand il avait 23 ans. Aucun test, un seul commentaire (« désolé »), et une variable nommée toto dont dépend toute la paie.',
    [
      choix(
        'Ajouter ton code tout en bas et prier',
        [3, -12, 5],
        'Ça marche. Tu viens de rejoindre la longue lignée des coupables.',
      ),
      choix(
        'Tout réécrire proprement',
        [-7, 15, -9],
        'Le code est magnifique. Le PDG l’a su, et il veut savoir ce que tu reproches à toto.',
      ),
      choix(
        'Renommer toto en totoFinal et fermer le fichier',
        [4, -6, 0],
        'Trois personnes n’ont pas été payées. L’une d’elles, c’est toi.',
      ),
    ],
  ),
  dossier(
    'time-tracking',
    'patrice',
    'Tes 35 heures sur 48 projets',
    'Patrice veut que toute l’équipe répartisse ses 35 heures entre 48 projets internes. Le logiciel refuse les chiffres impairs, et bloque ton salaire si tu oublies le code « Synergie-Innovation-Transverse ».',
    [
      choix(
        'Tout remplir sérieusement',
        [-11, -4, 11],
        'Cela a pris 35 heures. Il faut maintenant les déclarer quelque part.',
        { tous: 7 },
      ),
      choix(
        'Mettre « Synergie » partout',
        [7, 0, -9],
        'Synergie est devenu le plus gros projet de l’entreprise. On te demande de le diriger.',
      ),
      choix(
        'Écrire un script qui remplit au hasard',
        [6, -5, 4],
        'Le script est très bien noté. Il a reçu une prime. Toi non.',
      ),
    ],
  ),
];
