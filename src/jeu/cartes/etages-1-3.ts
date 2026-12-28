import type { Carte } from '../types';
import { carte, choix, pari } from './fabrique';

export const LIMBES: readonly Carte[] = [
  carte(
    'bienvenue',
    'regis',
    'Phoenix ! Une appli pour réserver une salle de réunion. Neuf étages. Facile.',
    choix('Et le précédent ?', [8, 0, -8], '« Quel précédent ? »'),
    choix('Facile !', [-4, 0, 10], 'Il note ta phrase. Il la ressortira.'),
  ),
  carte(
    'badge',
    'solange',
    'Ton badge ouvre l’entrée. Pas la sortie. Tu signes ici ?',
    choix('Lire d’abord', [8, 0, -10], 'Page 40 : ton âme. Classique.'),
    choix('Signer', [-6, 0, 10], 'Elle sourit. La lumière baisse.'),
  ),
  carte(
    'passation',
    'jeanMi',
    'Voilà le code de ton prédécesseur. Il a tout commenté. En larmes.',
    choix('Nettoyer', [-9, 14, 0], 'Tu trouves un « pardon » ligne 1204.'),
    choix('Ne rien toucher', [7, -11, 0], 'Ça marche. Personne ne respire.'),
  ),
  carte(
    'tour-de-table',
    'bastien',
    'Petit icebreaker : si tu étais un légume, tu serais quoi ?',
    choix('Cuit', [10, 0, -10], 'Premier rire de l’année.'),
    choix('Un brocoli agile', [-9, 0, 11], 'Applaudissements. Quelque chose meurt.'),
  ),
  carte(
    'ordi',
    'patrice',
    'Ton ordinateur arrive dans six semaines. En attendant, un carnet ?',
    choix('Coder sur papier', [-8, -7, 10], 'Il compile mal.'),
    choix('Prendre le mien', [0, 9, -9], 'La sécurité pleure. Doucement.'),
  ),
  carte(
    'estimation',
    'regis',
    'Il te faut combien de temps ? Dis un chiffre. Juste pour moi.',
    choix('Trois mois', [8, 0, -11], '« Donc trois semaines. »'),
    choix('Trois semaines', [-12, 0, 12], 'C’est déjà sur la slide.', {
      suite: { id: 'suite-chiffre', dans: 6 },
    }),
  ),
];

export const LUXURE: readonly Carte[] = [
  carte(
    'maquette',
    'chloe',
    'Le bouton respire, flotte et chante. C’est codable, non ?',
    choix('Oui, bien sûr', [0, -12, 11], 'Le bouton chante. Faux.'),
    choix('Un rectangle', [0, 9, -10], 'Elle part marcher sous la pluie.'),
  ),
  carte(
    'rose',
    'cerise',
    'On refait tout en rose. Le bleu, c’est anxiogène.',
    choix('Tout en rose', [-6, -7, 13], 'Tes yeux saignent en #FF3F8E.', { fonction: 'rose' }),
    choix('Garder le bleu', [5, 0, -10], '« Tu n’es pas très marque. »'),
  ),
  carte(
    'avatar',
    'brandon',
    'Chaque salle doit avoir un avatar 3D. Avec des jambes.',
    choix('Sans les jambes', [0, -8, 9], 'La salle Voltaire te fixe.', { fonction: 'avatar' }),
    choix('Non', [6, 0, -12], 'Il te retire de son réseau.'),
  ),
  carte(
    'demo-figma',
    'jeanEudes',
    'J’ai vendu la maquette. Le client croit que ça existe.',
    choix('L’avouer', [6, 0, -14], 'Silence. Puis un devis à la baisse.'),
    choix('La faire exister', [-13, -5, 12], 'Dimanche n’existe plus.'),
  ),
  carte(
    'logo',
    'cerise',
    'Le logo coûte 80 000 €. C’est le même, mais penché.',
    choix('Magnifique', [-8, 0, 10], 'Tu as penché avec.'),
    choix('Je le vois droit', [9, 0, -10], 'Il faut l’incliner, dit-elle. Toi aussi.'),
  ),
  carte(
    'pixel',
    'chloe',
    'C’est décalé d’un pixel. J’ai arrêté la mise en prod.',
    choix('Bouger le pixel', [-7, 9, -5], 'Il était bien avant. On le remet.'),
    choix('Relancer la prod', [-7, -6, 9], 'Elle a encadré la capture d’écran.'),
  ),
];

export const GOURMANDISE: readonly Carte[] = [
  carte(
    'ia-partout',
    'brandon',
    'Il faut de l’IA. Où ? Peu importe. Partout.',
    choix('Faire semblant', [-5, -7, 14], 'C’est un « si ». Il pleure de joie.', {
      fonction: 'ia',
    }),
    choix('Pour réserver ?', [8, 0, -13], '« Tu n’es pas prêt pour demain. »'),
  ),
  carte(
    'douze-features',
    'priscillia',
    'J’ai dit oui à douze petites choses. Douze grosses, en fait.',
    choix('En livrer douze', [-14, -6, 14], 'Onze marchent contre la douzième.'),
    choix('En garder une', [8, 6, -13], 'Elle doit rappeler onze personnes.'),
  ),
  carte(
    'horoscope',
    'cerise',
    'Et si l’appli donnait l’horoscope de la salle ?',
    choix('Pourquoi pas', [-6, -7, 12], 'Salle B : journée difficile.', { fonction: 'horoscope' }),
    choix('Pourquoi ?', [6, 0, -9], '« L’engagement. » Rien de plus.'),
  ),
  carte(
    'pizza',
    'regis',
    'Ce soir on reste tard. Mais j’ai pris des pizzas !',
    choix('Rester', [-13, 9, 8], 'Quatre fromages. Zéro famille.'),
    choix('Rentrer', [12, -5, -11], 'Il mange seul. Il compte.'),
  ),
  carte(
    'blockchain',
    'brandon',
    'Chaque réservation sur la blockchain. Immuable. Comme moi.',
    choix('Un tableur caché', [0, -9, 11], 'Décentralisé dans ton dossier « perso ».', {
      fonction: 'blockchain',
    }),
    choix('Refuser', [6, 5, -14], 'Il a écrit un post sur les gens comme toi.'),
  ),
  carte(
    'buffet',
    'machine',
    'Bzzz. Formule du midi : trois expressos et un sandwich triste ?',
    pari(
      'Tout prendre',
      [[14, 0, 0], 'Tu vois les sons. C’est agréable.'],
      [[-10, -6, 0], 'Le sandwich avait des projets.'],
    ),
    choix('Juste un café', [5, 0, -3], 'Elle respecte ça.'),
  ),
];
