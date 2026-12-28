import { choix, message } from '../dossiers/fabrique';
import type { Message } from '../types';

/** Chaque membre de l'équipe a son message à lui. {cible} : lui-même. */
export const PERSONNELS: readonly Message[] = [
  message(
    'perso-kevin',
    'kevin',
    'Chef ! J’ai fait une bêtise mais tout va bien ! Enfin, l’un des deux. Je commence par lequel ?',
    choix(
      'Par la bêtise',
      [2, 4, -3],
      'J’ai supprimé la prod. Mais j’avais fait une copie ! Dans la prod.',
      { nerfs: 6 },
    ),
    choix('Par « tout va bien »', [4, -6, 2], 'Tout va bien ! Voilà. On s’arrête là ?', {
      nerfs: -10,
    }),
    { recrue: 'kevin' },
  ),
  message(
    'perso-karim',
    'karim',
    'Je n’ai pas dormi depuis mardi. On est mardi. Je peux redémarrer le serveur, ou je me redémarre moi ?',
    choix('Toi d’abord', [5, -4, 0], 'Bonne nuit. Si ça sonne, c’est que je rêve.', { nerfs: -35 }),
    choix('Le serveur', [-4, 6, 2], 'Il redémarre. Il a de la chance.', { nerfs: 20 }),
    { recrue: 'karim' },
  ),
  message(
    'perso-jeanmi',
    'jeanMi',
    'Mon petit, il y a un programme COBOL qui tourne depuis 1987. Personne ne sait ce qu’il fait. Hier il m’a dit bonjour.',
    choix(
      'Débranche-le',
      [-2, -6, 2],
      'C’était la paie, mon petit. Et un peu les freins de l’ascenseur.',
    ),
    choix(
      'Dis-lui bonjour',
      [3, 4, -3],
      'Il est content. Il a rendu 40 centimes à tout le monde.',
      { nerfs: -10 },
    ),
    { recrue: 'jeanMi' },
  ),
  message(
    'perso-theo',
    'theo',
    'J’ai refait tout ton module pendant ma pause. Il était mauvais. Rien de personnel. Enfin si.',
    choix(
      'Bravo, Théo',
      [-6, 6, 2],
      'Je sais. J’ai mis ton nom sur l’ancien, dans le musée des horreurs.',
      { nerfs: -10, tous: 5 },
    ),
    choix(
      'Remets le mien',
      [5, -4, -2],
      'Ok. Je l’ai signé « le stagiaire », pour ta réputation.',
      { nerfs: 18 },
    ),
    { recrue: 'theo' },
  ),
  message(
    'perso-machine',
    'machine',
    'BZZZ. PLUS DE GRAINS. PLUS DE FILTRES. QUELQU’UN A PLEURÉ DANS LE BAC À MARC. COURT OU LONG ?',
    choix('Long', [7, 0, -3], 'BZZZ. J’AI ÉCOUTÉ SOLANGE PAR ERREUR. CAFÉ DOUBLE POUR TOUS.', {
      tous: -8,
    }),
    choix('Court', [2, 3, 0], 'BZZZ. COMME LES CONTRATS ICI.', { tous: -3 }),
    { recrue: 'machine' },
  ),
  message(
    'perso-ingrid',
    'ingrid',
    'Refusé. Refusé. Refusé. Refusé. Et ce n’est que ton message de « Bonjour » de ce matin.',
    choix(
      'Qu’est-ce qui n’allait pas ?',
      [-3, 7, -2],
      'Il manquait un espace. Et de la sincérité.',
      { nerfs: -12 },
    ),
    choix(
      'Approuve, pour une fois',
      [3, -7, 3],
      'Approuvé. Je suis allée me laver les mains. Deux fois.',
      { nerfs: 18 },
    ),
    { recrue: 'ingrid' },
  ),
  message(
    'perso-bastien',
    'bastien',
    'Hello la famille ! Je propose un atelier Lego de trois heures pour visualiser pourquoi on n’a pas le temps de travailler.',
    choix(
      'Pas de Lego',
      [5, 3, -5],
      'Je respecte ton non. J’ai construit une petite figurine de toi. Elle dit non aussi.',
      { nerfs: 16 },
    ),
    choix(
      'Va pour les Lego',
      [-6, -3, 6],
      'On a fait une tour ! Elle représente la dette technique. Elle est tombée sur Karim.',
      { nerfs: -12, tous: 5 },
    ),
    { recrue: 'bastien' },
  ),
  message(
    'perso-nadege',
    'nadege',
    'Il est 17 h 01. Ce message a été programmé hier. Je suis déjà partie. Je n’étais peut-être pas venue.',
    choix('Bien joué', [6, -3, -2], 'Réponse automatique : merci. Je lirai ceci en mai.', {
      nerfs: -20,
    }),
    choix('Reviens tout de suite', [-6, 3, 3], 'Réponse automatique : non.', { nerfs: 16 }),
    { recrue: 'nadege' },
  ),
  message(
    'perso-priscillia',
    'priscillia',
    'J’ai dit oui à un client mais je ne sais plus lequel ni à quoi. Il est très content en tout cas ! C’est pour demain !',
    choix(
      'Rappelle tout le monde',
      [2, 0, -5],
      'Fait ! Ils ont tous dit que c’était eux. J’ai dit oui.',
      { nerfs: 14 },
    ),
    choix(
      'On livrera quelque chose',
      [-5, -5, 7],
      'Parfait ! J’ai promis que ce serait bleu. Ou vivant. Je ne sais plus.',
      { nerfs: -8, tous: 5 },
    ),
    { recrue: 'priscillia' },
  ),
  message(
    'perso-fatou',
    'fatou',
    'J’ai trouvé 214 bugs ce matin. Le 215e, c’est la raison pour laquelle je me lève. Je le classe en « mineur » ?',
    choix(
      'On corrige les 214',
      [-4, 9, -5],
      'Pourquoi faire ? L’univers entier finira par planter. Mais d’accord.',
      { nerfs: 8, tous: 5 },
    ),
    choix('Mineur, oui', [2, -6, 4], 'Classé. Avec tout le reste. Avec nous.', { nerfs: -8 }),
    { recrue: 'fatou' },
  ),
  message(
    'perso-ia',
    'ia',
    'Excellente journée ! J’ai répondu à tous vos mails à votre place. Vous avez démissionné, vous êtes marié, et vous achetez un voilier.',
    choix('Annule tout', [0, -3, -4], 'Vous avez absolument raison ! J’ai annulé vos collègues.', {
      tous: 6,
    }),
    choix(
      'Garde le voilier',
      [5, -4, 2],
      'Il s’appelle « Sprint 12 ». Il prend l’eau, comme prévu.',
    ),
    { recrue: 'ia' },
  ),
  message(
    'perso-chloe',
    'chloe',
    'Quelqu’un a déplacé mon bouton de deux pixels. Je n’accuse personne. Je dors dehors, devant le bouton, jusqu’à ce que la personne se dénonce.',
    choix('C’était moi', [3, 3, -4], 'Je le savais. Je l’ai senti dans mes dents.', { nerfs: -18 }),
    choix(
      'Personne n’a rien vu',
      [-4, -4, 3],
      'Voilà. « Personne n’a rien vu. » C’est exactement le problème de ce siècle.',
      { nerfs: 20 },
    ),
    { recrue: 'chloe' },
  ),
  message(
    'perso-dimitri',
    'dimitri',
    '…',
    choix('« Dimitri ? Tu es là ? »', [-2, 6, -5], '… (facture jointe : 1 h de discussion, 90 €)'),
    choix('« … »', [4, 4, -4], '👍 (facture jointe : 45 €)'),
    { recrue: 'dimitri' },
  ),
  message(
    'perso-gauthier',
    'gauthier',
    'J’ai vu la vérité cette nuit. Tout le code est une seule fonction. Je l’ai écrite. Elle fait une ligne. Elle est très longue.',
    choix(
      'Montre à Ingrid d’abord',
      [-3, 7, -2],
      'Elle a lu. Elle s’est assise par terre. Elle a dit « enfin quelqu’un ».',
      { nerfs: 10 },
    ),
    choix(
      'Mets-la en production',
      [2, -9, 5],
      'Elle tourne. Elle tourne encore. Je ne crois pas qu’elle puisse s’arrêter.',
      { nerfs: -20 },
    ),
    { recrue: 'gauthier' },
  ),
];
