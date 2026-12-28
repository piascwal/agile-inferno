import type { Carte } from '../types';
import { carte, choix } from './fabrique';

/** Conséquences : elles ne sortent que si une décision les a semées. */
export const SUITES: readonly Carte[] = [
  carte(
    'suite-rust',
    'gauthier',
    'Vos fichiers .rs… c’est du JavaScript déguisé. J’ai pleuré. Je le dis ?',
    choix('Acheter son silence', [-8, 0, 6], 'Un clavier mécanique. Il tape fort.'),
    choix('Dis-le', [7, 6, -14], 'Brandon l’a appris par un thread.'),
  ),
  carte(
    'suite-chiffre',
    'regis',
    'Tes trois semaines sont passées. En dix jours. On livre ?',
    choix('« J’ai dit ça ? »', [6, 0, -12], 'Il a la capture. Encadrée.'),
    choix('On livre', [-12, -9, 12], 'Livrer quoi, reste ouvert.'),
  ),
  carte(
    'suite-ingrid',
    'ingrid',
    'Le concurrent m’offre 40 % de plus. Et une porte qui s’ouvre.',
    choix('Supplier', [8, 6, -9], 'Elle reste. Elle a fait corriger ta lettre.'),
    choix('« Bonne chance »', [-12, -9, 4], 'Elle a laissé un dernier commentaire. Long.'),
  ),
  carte(
    'suite-kevin',
    'kevin',
    'Chef ! Je travaille chez le client maintenant. Je suis votre client.',
    choix('« Monsieur Kévin »', [-6, 0, 10], 'Il t’offre un sticker.'),
    choix('« Désolé, Kévin »', [11, 0, -5], 'Il pleure. Il paie d’avance.'),
  ),
  carte(
    'suite-video',
    'client',
    'J’AI ADORÉ LA VIDÉO. OÙ EST LE BOUTON « PAUSE » DANS LA VRAIE ?',
    choix('L’ajouter', [-7, -8, 10], 'Phoenix se met en pause. Seule.'),
    choix('Avouer', [6, 0, -13], '« DONC C’ÉTAIT UN FILM ? »'),
  ),
  carte(
    'suite-cloud',
    'karim',
    'Quelqu’un a éteint le cloud la nuit. Le Japon a appelé.',
    choix('« C’est Patrice »', [8, 0, -7], 'Il est au tribunal de Tokyo. En visio.'),
    choix('S’excuser', [-8, 6, 5], 'Trente courbettes. Dos bloqué.'),
  ),
  carte(
    'suite-vert',
    'brisac',
    'Tout est vert depuis des mois. Nous réduisons donc votre budget.',
    choix('Remettre du rouge', [8, 0, -13], '« Quelle couleur vulgaire. »'),
    choix('Sourire en vert', [-13, -6, 11], 'Tu te débrouilleras. En vert.'),
  ),
  carte(
    'suite-ballons',
    'nadege',
    'Les ballons du licenciement. Ils sont encore là. Ils nous suivent.',
    choix('Ouvrir la fenêtre', [11, 0, -6], 'Elle ne s’ouvre toujours pas.'),
    choix('Les accueillir', [-6, 0, 6], 'L’un d’eux a eu ton bureau.'),
  ),
];
