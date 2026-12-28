import type { Carte } from '../types';
import { carte, choix, pari } from './fabrique';

export const VIOLENCE: readonly Carte[] = [
  carte(
    'prod-down',
    'karim',
    'La prod est tombée. Je crois qu’elle a sauté.',
    choix('Regarder brûler', [5, -13, -10], 'C’est joli, quand même.'),
    choix('Tout redémarrer', [-9, 7, 5], 'Éteint, rallumé. Vingt ans d’études.'),
    { urgente: true },
  ),
  carte(
    'vendredi',
    'theo',
    'Vendredi, 17 h 58. Je pousse. Un truc minuscule.',
    choix('Pousse', [-11, -12, 11], 'Minuscule. Comme un trou dans un bateau.'),
    choix('Pose ce clavier', [6, 6, -9], 'Il a poussé quand même. Ailleurs.'),
    { urgente: true },
  ),
  carte(
    'base-effacee',
    'kevin',
    'Chef, c’est grave si j’ai fait DROP TABLE ?',
    choix('Ce n’est pas toi', [12, -10, -8], 'Il te suivrait dans le feu. Il y est.'),
    choix('Le dénoncer', [-14, 0, 9], 'Il dit merci pour l’opportunité.', {
      suite: { id: 'suite-kevin', dans: 5 },
    }),
    { urgente: true },
  ),
  carte(
    'faille',
    'ingrid',
    'Le mot de passe de la base est « password ». Avec un S majuscule.',
    choix('Le changer', [-5, 11, -8], 'Plus rien ne marche. Donc c’est sûr.'),
    choix('Ajouter un point', [4, -9, 6], '« Password. » Imprenable.'),
  ),
  carte(
    'nuit',
    'karim',
    '3 h 12. Une alerte. Encore. Je rêve en rouge.',
    choix('Prendre sa nuit', [13, 0, -9], 'Il dort sous le bureau. Il ronfle en YAML.'),
    choix('Couper l’alerte', [6, -14, 0], 'Le silence. Le pire des bruits.'),
  ),
  carte(
    'rollback',
    'client',
    'RIEN NE MARCHE. JE VEUX LA VERSION D’AVANT. AVEC LES NOUVEAUTÉS.',
    choix('Revenir en arrière', [0, 7, -11], 'Il réclame le bug. Il l’aimait.'),
    choix('Changer le numéro', [-5, -8, 13], '« ENFIN. » Rien n’a bougé.'),
  ),
];

export const FRAUDE: readonly Carte[] = [
  carte(
    'indicateurs',
    'regis',
    'L’indicateur est rouge. Tu peux le mettre en vert ?',
    choix('Régler le problème', [-10, 9, -9], '« On t’a demandé une couleur. »'),
    choix('Le mettre en vert', [-5, -8, 13], 'Le projet va mieux. Visuellement.', {
      suite: { id: 'suite-vert', dans: 4 },
    }),
  ),
  carte(
    'dark-pattern',
    'cerise',
    'Le bouton « Annuler » : gris clair, sur blanc, derrière un autre.',
    choix('Parfait', [-9, 0, 12], '+300 % de clients prisonniers.', { fonction: 'cookies' }),
    choix('Le rendre visible', [7, 5, -11], 'Tout le monde l’a cliqué.'),
  ),
  carte(
    'velocite',
    'bastien',
    'La vélocité baisse. On pourrait compter les points deux fois ?',
    choix('Trois fois', [-6, 0, 11], 'Vous êtes l’équipe la plus rapide du monde.'),
    choix('Une seule', [9, 0, -10], 'Il découvre l’effroi du vrai chiffre.'),
  ),
  carte(
    'audit',
    'consultant',
    'Votre code est noté E. Pour 9 000 €, je connais un D.',
    choix('Acheter le D', [-6, 0, 11], 'Encadré à l’accueil.'),
    choix('Mériter un C', [-11, 13, -5], 'Il a perdu un client. Toi aussi.'),
  ),
  carte(
    'avis',
    'jeanEudes',
    'Il nous faut 500 avis cinq étoiles. Tu as des cousins ?',
    choix('Refuser', [8, 0, -11], '1,3 étoile. Dont une de ta mère.'),
    choix('Inventer', [-8, 0, 12], '« Super salle, table plate. » Signé : la table.'),
  ),
  carte(
    'budget-truque',
    'patrice',
    'Il me manque deux millions. Tu les avais, non ?',
    pari(
      '« C’est Régis »',
      [[6, 0, 10], 'Il l’a cru. Régis aussi.'],
      [[-6, 0, -15], 'Régis était derrière toi.'],
    ),
    choix('Chercher avec lui', [-8, -4, 8], 'Ils étaient dans le logo.'),
  ),
];

export const TRAHISON: readonly Carte[] = [
  carte(
    'remplacer-equipe',
    'brisac',
    'Votre équipe coûte cher. L’IA, elle, ne mange pas.',
    choix('Garder l’équipe', [13, 0, -15], 'Ils ne le sauront jamais.'),
    choix('« À voir »', [-16, 0, 12], 'L’open space a tout entendu.'),
  ),
  carte(
    'bouc',
    'regis',
    'Il faut un responsable. J’ai mis ton nom, c’était plus court.',
    choix('Mettre le sien', [9, 0, -10], 'Il a cinq lettres. Il a compté.'),
    choix('Encaisser', [-9, 0, 9], '« Quel esprit d’équipe. »'),
  ),
  carte(
    'trahison-theo',
    'theo',
    'Le concurrent me double. Il te prend aussi, si je le dis bien.',
    choix('Le retenir', [6, 9, -12], 'Il reste. Il en parlera toujours.'),
    choix('Bon vent', [-9, -8, 7], 'Il est parti avec le mot de passe.'),
  ),
  carte(
    'memo',
    'solange',
    'On se sépare de 30 % des gens. J’ai fait des ballons !',
    choix('Crever les ballons', [14, 0, -14], 'Le plus beau bruit de l’année.'),
    choix('En gonfler un', [-15, 0, 12], 'Il est écrit « MERCI ». Au dos : ton prénom.', {
      suite: { id: 'suite-ballons', dans: 2 },
    }),
  ),
  carte(
    'actionnaires',
    'brisac',
    'Les actionnaires demandent : à quoi sert Phoenix ?',
    choix('À réserver une salle', [7, 0, -12], 'Un silence. « Une salle ? »'),
    choix('À disrupter l’espace', [-6, -6, 14], 'L’action monte. Tu descends.'),
  ),
  carte(
    'dernier-bug',
    'fatou',
    'J’ai trouvé un bug. Il est là depuis le premier jour. C’est nous.',
    choix('Le corriger', [-9, 14, -6], 'Tout le monde s’est tu. Ça compilait.'),
    choix('Le livrer', [7, -12, 7], 'Fonctionnalité centrale, disent-ils.'),
  ),
];

export const FINALE: Carte = carte(
  'finale',
  'lucifer',
  'Phoenix est en ligne. Personne ne l’utilise. Magnifique. Tu veux ma place ?',
  choix('Prendre l’escalier', [0, 0, 0], 'Il y avait un escalier. Depuis le début.', {
    fin: 'escalier',
  }),
  choix('Signer', [0, 0, 0], 'L’encre est tiède.', { fin: 'trone' }),
);
