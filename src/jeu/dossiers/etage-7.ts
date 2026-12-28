import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const VIOLENCE: readonly Dossier[] = [
  dossier(
    'delete',
    'karim',
    'DELETE sans WHERE',
    'Deux millions de comptes clients viennent de disparaître. Karim a oublié la clause WHERE. Sa défense : « La commande a répondu super vite. Franchement, mes index sont excellents. »',
    [
      choix(
        'Restaurer la sauvegarde d’avant-hier',
        [-7, 7, -9],
        'Tout est revenu, y compris 6 000 clients qui avaient eu tant de mal à partir.',
        { tous: 6 },
      ),
      choix(
        'Annoncer une « maintenance planifiée »',
        [-4, -9, 12],
        'Planifiée par qui ? Le client félicite l’équipe pour son organisation.',
      ),
      choix(
        'Recréer deux millions de noms de mémoire',
        [-14, -4, 6],
        'Il y a désormais 900 000 Kévin. Le marketing parle d’une « cible très homogène ».',
        { tous: 13 },
      ),
    ],
  ),
  dossier(
    'vendredi',
    'theo',
    'Vendredi, 17 h 58',
    'Théo veut mettre en production « un tout petit changement, une ligne ». On est vendredi, il est 17 h 58, il a déjà son manteau, et il sourit.',
    [
      choix(
        'Le laisser faire',
        [-6, -15, 11],
        'Une ligne. Tout le week-end. Théo n’avait plus de réseau, à Ibiza.',
        { tous: 11 },
      ),
      choix(
        'Lui confisquer son clavier',
        [4, 9, -8],
        'Il a poussé le changement depuis sa montre.',
      ),
      choix(
        'Exiger qu’il reste d’astreinte jusqu’à lundi',
        [-5, 6, 3],
        'Il a enlevé son manteau. Finalement, ça pouvait attendre mardi.',
        { tous: 3 },
      ),
    ],
  ),
  dossier(
    'logs',
    'karim',
    '40 Go de cartes bancaires',
    'Le serveur est tombé, disque plein. Un fichier enregistre depuis deux ans toutes les cartes bancaires des clients, en clair, pour « vérifier un petit truc de formatage ». Le petit truc est réglé depuis deux ans.',
    [
      choix(
        'Tout effacer et prévenir les clients',
        [3, 11, -15],
        'C’était la chose à faire. C’est écrit en toutes lettres dans ta lettre d’avertissement.',
      ),
      choix(
        'Tout effacer et ne prévenir personne',
        [-6, 6, 6],
        'Il n’y a plus de preuve. Il y a en revanche onze témoins, et ils ont tous soif le jeudi.',
        { suite: { id: 'suite-logs', dans: 3 } },
      ),
      choix(
        'Le garder, « au cas où »',
        [-3, -13, 6],
        'Le cas où est arrivé mardi. Il avait un accent russe et beaucoup d’humour.',
      ),
    ],
  ),
  dossier(
    'client-rage',
    'client',
    'Le Client appelle',
    'LE BOUTON EST BLEU. J’AVAIS DIT BLEU, MAIS PAS CE BLEU. TOUTE MA DIRECTION EST DANS LA PIÈCE. ILS ONT PRIS LE TRAIN POUR LE VOIR.',
    [
      choix(
        '« C’est corrigé, rechargez la page »',
        [0, -4, 12],
        '« AH. LÀ, OUI. » Tu n’as touché à rien. Le train du retour est en retard.',
      ),
      choix(
        '« Quel bleu voulez-vous ? »',
        [-8, 0, -4],
        '« UN BLEU PLUS… ROUGE. » L’appel a duré trois heures.',
        { tous: 5 },
      ),
      choix(
        'Mettre l’appel sur haut-parleur dans l’open space',
        [14, 0, -13],
        'Quelqu’un a fait un remix. Il l’a entendu. Il voudrait les droits.',
        { tous: -8 },
      ),
    ],
    { appel: true },
  ),
  dossier(
    'astreinte-dodo',
    'solange',
    'Les anxiolytiques',
    'Solange a consulté les relevés de la mutuelle : {cible} prend des anxiolytiques. « C’est parfait pour les astreintes de nuit, [il|elle] ne dort déjà pas. On optimise l’existant ! »',
    [
      choix(
        'Refuser, et lui dire que c’est illégal',
        [13, 0, -14],
        '« Illégal, c’est un mot très négatif. » Elle l’a noté dans ton dossier. Le tien, cette fois.',
        { nerfs: -12 },
      ),
      choix(
        'Valider : il faut bien couvrir les nuits',
        [-15, 5, 12],
        '{cible} a répondu à 212 alertes. Dont 180 qui n’existaient pas.',
        { nerfs: 38 },
      ),
      choix(
        'Te porter volontaire à sa place',
        [10, -8, 3],
        'Tu dors sous le bureau. La moquette connaît la forme de ton visage.',
        { nerfs: -20 },
      ),
    ],
    { cible: true },
  ),
];
