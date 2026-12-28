import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const COLERE: readonly Dossier[] = [
  dossier(
    'tabs',
    'theo',
    'Guerre de religion',
    'Depuis quatre heures, l’équipe se déchire : tabulations ou espaces ? La production est à l’arrêt, quelqu’un a cité un message Reddit de 2014, et Ingrid vient d’enlever ses lunettes. C’est mauvais signe.',
    [
      choix(
        'Imposer les tabulations par décret',
        [-11, 7, 3],
        'La paix est revenue, sous la forme d’une haine silencieuse.',
        { tous: 8 },
      ),
      choix(
        'Imposer les espaces et bannir les dissidents',
        [-12, 8, 3],
        'Trois dissidents codent maintenant depuis le parking. Leur moral est excellent.',
        { tous: 9 },
      ),
      choix(
        'Les laisser régler ça entre eux',
        [-5, -9, 0],
        'Un clavier mécanique a traversé l’open space. Il a fait un très beau bruit.',
        { tous: 5 },
      ),
    ],
  ),
  dossier(
    'flex-office',
    'solange',
    'Le flex office',
    'Les bureaux attribués sont supprimés. Il y a 40 places pour 60 personnes, et l’équipe commerciale téléphone debout sur le babyfoot. « Le mouvement, c’est la vie », dit Solange depuis son bureau fermé à clé.',
    [
      choix(
        'Acheter des casques anti-bruit de ta poche',
        [11, 3, -4],
        '340 €. La note de frais est refusée : « confort personnel ».',
        { tous: -8 },
      ),
      choix(
        'Scier une barre du babyfoot pendant la nuit',
        [13, 0, -10],
        'Une cellule psychologique a été ouverte pour les commerciaux.',
        { tous: -9 },
      ),
      choix(
        'Arriver à 5 h pour garder ta place',
        [-10, -4, 9],
        'La direction salue ton engagement. Tu dors dans le placard à câbles.',
        { tous: 7 },
      ),
    ],
  ),
  dossier(
    'reply-all',
    'regis',
    'Répondre à tous',
    'Régis a mis 800 personnes en copie d’un mail vide. Depuis une heure, chacun répond « Bien reçu », puis « Merci de me retirer de la liste », puis « Merci d’arrêter de répondre à tous ». À tous.',
    [
      choix(
        'Répondre à tous : « ARRÊTEZ DE RÉPONDRE À TOUS »',
        [11, 0, -11],
        'Tu es une légende sur neuf étages. Tu as aussi reçu 340 « Bien reçu ».',
        { tous: -5 },
      ),
      choix(
        'Couper le serveur de mails',
        [8, -9, -7],
        'Silence total. Il a fallu trois jours pour que quelqu’un s’en plaigne. Par courrier.',
      ),
      choix(
        'Répondre « Bien reçu »',
        [-7, 0, 7],
        'Tu es le numéro 412. Tu as senti quelque chose s’éteindre.',
        { tous: 4 },
      ),
    ],
  ),
  dossier(
    'glassdoor',
    'brisac',
    'Une étoile sur Glassdoor',
    'Un avis anonyme décrit BigCorp comme « une secte, mais avec des tickets-restaurant ». Mme de Brisac a reconnu le style {de cible}. Elle veut son départ ce soir, pour zéro euro.',
    [
      choix(
        'Refuser : un avis anonyme ne prouve rien',
        [12, 0, -15],
        'Elle a posé son stylo. Dans cette entreprise, c’est une menace de mort.',
        { nerfs: -10 },
      ),
      choix(
        'Organiser le départ',
        [-17, 0, 15],
        '{cible} a rendu son badge. L’avis était de Kévin. Il trouvait ça gentil.',
        { depart: true, tous: 15 },
      ),
      choix(
        'Publier 200 faux avis à cinq étoiles',
        [-4, -3, 11],
        '« Ambiance familiale, comme dans les familles qui se parlent encore. »',
      ),
    ],
    { cible: true },
  ),
  dossier(
    'retro',
    'bastien',
    'La rétro qui dérape',
    'Bastien a demandé à chacun d’écrire « ce qu’il ressent » sur un post-it. En lisant le premier à voix haute, il a arrêté de sourire. Il parle de Régis. Régis est dans la salle.',
    [
      choix(
        'Dire que c’est toi qui l’as écrit',
        [14, 0, -13],
        'L’équipe ne l’oubliera jamais. Régis non plus.',
        { tous: -10 },
      ),
      choix(
        'Demander à qui appartient cette écriture',
        [-15, 0, 9],
        'Toute la salle a baissé les yeux. Bastien a mangé le post-it.',
        { tous: 13 },
      ),
      choix(
        'Déclencher l’alarme incendie',
        [7, -3, -4],
        'Meilleure rétro de l’année. Les pompiers ont laissé un post-it vert.',
        { tous: -5 },
      ),
    ],
  ),
];
