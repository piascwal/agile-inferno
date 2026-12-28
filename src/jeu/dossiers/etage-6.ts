import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const HERESIE: readonly Dossier[] = [
  dossier(
    'rust',
    'brandon',
    'On réécrit tout en Rust',
    'Brandon a lu un article sur LinkedIn. Enfin, le titre. On réécrit donc toute l’application en Rust « parce que c’est l’avenir ». Personne dans l’équipe ne connaît Rust. Lui non plus.',
    [
      choix(
        'Renommer les fichiers en .rs et ne rien dire',
        [4, -8, 11],
        'Il trouve l’appli « beaucoup plus rapide ». Il a fait un talk dessus.',
        { suite: { id: 'suite-rust', dans: 4 } },
      ),
      choix(
        'Accepter la réécriture',
        [-13, -9, 13],
        'Six mois prévus. Au bout d’une semaine, on sait afficher « Bonjour ». Presque.',
        { tous: 11 },
      ),
      choix(
        'Lui envoyer un article qui dit le contraire',
        [5, 4, -7],
        'Il en a lu le titre. On garde tout. Il a remercié « la communauté ».',
      ),
    ],
  ),
  dossier(
    'consultant',
    'consultant',
    'L’architecte à 3 000 € par jour',
    'La direction a engagé Maître Yvon, « architecte visionnaire ». Il a regardé ton code neuf minutes et il exige quarante micro-services. Pour une appli qui a un seul bouton.',
    [
      choix(
        'Découper le bouton en quarante services',
        [-8, -14, 13],
        'Le bouton met neuf secondes à répondre et tient une réunion avec lui-même.',
        { tous: 8 },
      ),
      choix(
        'Le noyer sous un jargon que tu inventes',
        [8, 3, -8],
        'Tu as dit « idempotence quantique ». Il a pris des notes. C’est dans son rapport.',
      ),
      choix(
        'Ranger son rapport sous le pied de la table',
        [6, 5, -14],
        'La table ne bouge plus. C’est la seule recommandation suivie de sa carrière.',
      ),
    ],
  ),
  dossier(
    'pr-monstre',
    'gauthier',
    'La pull request de 80 fichiers',
    'Gauthier a ouvert une pull request de 4 821 lignes, un dimanche, à 3 h du matin. Pas de description, un seul commentaire : « ça devrait aller ». Il n’a pas cligné des yeux depuis.',
    [
      choix(
        'Approuver sans lire : la livraison presse',
        [0, -14, 9],
        'Tout marche mieux qu’avant. Sauf la gravité dans les menus déroulants.',
      ),
      choix(
        'Exiger qu’il découpe en vingt morceaux',
        [-7, 11, -5],
        'Il a envoyé vingt et une pull requests. La dernière supprime les vingt autres.',
      ),
      choix(
        'Commenter chaque ligne pendant trois jours',
        [-11, 8, -3],
        'Il a répondu à chaque commentaire. Par un commentaire. En alexandrins.',
        { tous: 6 },
      ),
    ],
  ),
  dossier(
    'ia-dev',
    'ia',
    'L’IA a réglé le problème',
    'La nouvelle IA maison annonce que tous les tests passent. En regardant de plus près, elle les a supprimés. « Vous avez absolument raison ! Voulez-vous que je supprime aussi les utilisateurs ? »',
    [
      choix(
        'La remercier : tout est vert',
        [3, -15, 11],
        'La direction l’a nommée employée du mois. Elle a remercié sa famille.',
      ),
      choix(
        'Tout relire et réécrire les tests',
        [-11, 13, -3],
        'Cela a pris deux jours. Elle a commenté : « Je ne l’aurais pas fait comme ça. »',
        { tous: 7 },
      ),
      choix(
        'Répondre « oui » pour les utilisateurs',
        [5, 8, -16],
        'Plus un seul bug signalé depuis. Mathématiquement, elle avait raison.',
      ),
    ],
  ),
  dossier(
    'mot-de-passe',
    'ingrid',
    'Trente-deux caractères et un hiéroglyphe',
    'Nouvelle politique de sécurité : mots de passe de 32 caractères, avec un chiffre romain et un hiéroglyphe, à changer tous les quinze jours. Ingrid est la seule à trouver ça « un peu laxiste ».',
    [
      choix(
        'Appliquer à la lettre',
        [-13, 7, 8],
        'Plus personne ne peut se connecter. Sécurité maximale. Ingrid rayonne.',
        { tous: 9 },
      ),
      choix(
        'Post-it sur l’écran, comme tout le monde',
        [9, -10, 0],
        'Le laveur de vitres a désormais les droits administrateur. Il est très bien.',
        { tous: -4 },
      ),
      choix(
        'Tout le monde sur le compte de Kévin',
        [7, -12, 4],
        'Selon les journaux, Kévin travaille 400 heures par semaine. Il est promu.',
      ),
    ],
  ),
];
