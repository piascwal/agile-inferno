import { choix, message } from '../dossiers/fabrique';
import type { Message } from '../types';

/** Ce que la hiérarchie écrit quand personne ne regarde. */
export const DIRECTION: readonly Message[] = [
  message(
    'divorce',
    'regis',
    'Le divorce {de cible} est acté. Comme [il|elle] n’a plus de vie privée, je lui ai mis les livraisons de 23 h. C’est gagnant-gagnant.',
    choix(
      'Non. Laisse-[le|la] respirer',
      [4, 0, -7],
      'Tu gères l’humain, je gère l’entreprise. On verra qui est encore là en juin.',
      { nerfs: -10 },
    ),
    choix(
      'Ça tombe bien pour le planning',
      [-7, 0, 5],
      'J’adore bosser avec toi. On dirait que tu ne ressens rien.',
      { nerfs: 22 },
    ),
  ),
  message(
    'enfant',
    'brisac',
    'L’enfant {de cible} est malade, paraît-il. Rappelez-lui que la production n’a pas de fièvre, elle.',
    choix(
      '[Il|Elle] reste avec son enfant',
      [6, 0, -8],
      'Très bien. J’espère que cet enfant sait déployer.',
      { nerfs: -18 },
    ),
    choix('Je transmets tel quel', [-8, 0, 5], 'Merci. Embrassez l’enfant. De loin.', {
      nerfs: 26,
    }),
  ),
  message(
    'empathie',
    'solange',
    'Le test de personnalité est formel : {cible} a trop d’empathie. On peut [le|la] remplacer par un script. J’ai demandé, le script est d’accord !',
    choix(
      'L’empathie n’est pas un défaut',
      [5, 0, -6],
      'C’est exactement ce que dirait quelqu’un qui a trop d’empathie. Je te mets au stage aussi.',
    ),
    choix(
      'Fais un test, juste pour voir',
      [-6, -4, 5],
      'Le script a fait une dépression en onze minutes. On garde {cible} !',
      { nerfs: 18 },
    ),
  ),
  message(
    'nez',
    'patrice',
    '{cible} a saigné du nez sur son clavier, à cause de la fatigue. On déduit le nettoyage de sa prime ? C’est 14 €.',
    choix(
      'On lui offre surtout une journée',
      [6, 0, -7],
      'Une journée coûte 212 €. Le nez coûtait 14. Je note que tu ne sais pas compter.',
      { nerfs: -20 },
    ),
    choix(
      'Le clavier est à la société…',
      [-8, 0, 5],
      'Voilà quelqu’un de raisonnable. Je lui facture aussi le mouchoir.',
      { nerfs: 24 },
    ),
  ),
  message(
    'reunion-21h',
    'priscillia',
    'Coucou ! J’ai mis une réunion à 21 h 30, obligatoire. La vie de famille de l’équipe nuit un peu à notre scalabilité. Bisous !',
    choix('Aucune réunion après 18 h', [6, 0, -6], 'Oui ! Bien sûr ! Je la mets à 6 h, alors.', {
      tous: -4,
    }),
    choix('On sera là', [-7, 2, 5], 'Super ! Prévoyez un oreiller, il y a 94 slides.', { tous: 8 }),
  ),
  message(
    'burnout-feignant',
    'solange',
    'Entre nous, le burn-out, c’est dans la tête. {cible} manque juste de résilience. Tu [le|la] mets au yoga ou à la porte ?',
    choix('On baisse sa charge de travail', [6, -3, -6], 'Oh. Quelle approche… européenne.', {
      nerfs: -20,
    }),
    choix(
      'Au yoga',
      [-5, 0, 4],
      'Le yoga est à 7 h, sur le parking. S’[il|elle] pleure, ça compte comme du cardio.',
      { nerfs: 18 },
    ),
  ),
  message(
    'teletravail',
    'brisac',
    'Je supprime le télétravail. Ceux qui habitent loin peuvent dormir dans leur voiture. Le parking est à 12 € la nuit.',
    choix(
      'Vous ne pouvez pas faire ça',
      [7, 0, -9],
      'Je l’ai fait pendant que vous écriviez « vous ».',
      { tous: -4 },
    ),
    choix(
      'Je l’annonce à l’équipe',
      [-9, 0, 6],
      'Parfait. Précisez que le petit-déjeuner n’est pas compris.',
      { tous: 9 },
    ),
  ),
  message(
    'periode-essai',
    'solange',
    'On prolonge la période d’essai {de cible} ? [Il|Elle] est là depuis six ans, mais la peur, ça [le rend si productif|la rend si productive].',
    choix(
      'Six ans, c’est une réponse',
      [5, 0, -5],
      'Dommage. J’avais déjà commandé les ballons « Bienvenue ».',
      { nerfs: -10 },
    ),
    choix('Prolonge', [-7, 3, 4], 'Trop bien ! On [le|la] titularisera à la retraite.', {
      nerfs: 24,
    }),
  ),
  message(
    'week-end',
    'regis',
    'Petit point sémantique : on ne dit plus « week-end », on dit « fenêtre d’opportunité ». Tu peux en parler à l’équipe avec le sourire ?',
    choix(
      'On dit « week-end »',
      [6, 0, -6],
      'Je t’inscris à la formation « Bienveillance lexicale ». C’est dimanche.',
      { tous: -3 },
    ),
    choix(
      'J’en parle avec le sourire',
      [-7, 3, 5],
      'Magnifique. Et « dormir », c’est « un temps faible ».',
      { tous: 7 },
    ),
  ),
  message(
    'noel',
    'solange',
    'Pour le Secret Santa, la direction a tiré {cible}. Le cadeau, c’est une lettre recommandée. Tu peux faire le paquet ? Tu as de si jolies mains.',
    choix(
      'J’ouvre la lettre et je la broie',
      [6, 0, -8],
      'C’était une carte cadeau, en fait. Bon. Non. Mais quand même.',
      { nerfs: -8 },
    ),
    choix(
      'Avec un ruban ?',
      [-9, 0, 6],
      'Rouge ! Comme l’alerte ! Tu es vraiment quelqu’un de la famille.',
      { nerfs: 30 },
    ),
  ),
  message(
    'cafe',
    'patrice',
    'J’ai calculé : l’équipe a bu 412 cafés ce mois-ci. À partir de demain, un café par jour et par personne, sur présentation du ticket Jira correspondant.',
    choix(
      'Touche pas à la machine',
      [8, 0, -7],
      'Le ton est noté. Je l’ai mis dans la colonne « ton ».',
      { tous: -5 },
    ),
    choix('On créera les tickets', [-9, -2, 5], 'Très bien. Priorité basse, le café.', { tous: 9 }),
  ),
  message(
    'concours',
    'regis',
    'Je lance un concours : l’employé du mois gagne une place de parking. Le dernier du classement perd la sienne. Et son poste. Ludique, non ?',
    choix('Annule ça tout de suite', [6, 0, -7], 'D’accord. Mais tu étais troisième.', {
      tous: -3,
    }),
    choix(
      'J’imprime le classement',
      [-8, 4, 6],
      'Mets des étoiles dorées ! Les gens feraient n’importe quoi pour une étoile dorée.',
      { tous: 9 },
    ),
  ),
  message(
    'linkedin',
    'cerise',
    'Hello ! J’ai écrit ton post LinkedIn : « Hier, j’ai licencié ma meilleure amie. Voici 7 leçons de leadership. » Je publie ?',
    choix(
      'Je n’ai licencié personne',
      [4, 0, -5],
      'Pas encore, mais il faut penser à l’algorithme.',
    ),
    choix(
      'Publie',
      [-7, 0, 8],
      '14 000 likes ! Ta mère a commenté « C’est qui ce monstre ». Super engagement.',
      { tous: 4 },
    ),
  ),
  message(
    'budget-tests',
    'patrice',
    'Je vois une ligne « Tests ». Si les développeurs travaillent bien, pourquoi payer pour vérifier ? On supprime.',
    choix('Les tests restent', [0, 6, -6], 'Très bien. Je supprime le chauffage, alors.', {
      tous: 3,
    }),
    choix('Supprime', [0, -9, 7], 'Et voilà. Zéro test en échec. C’est de la qualité, ça.'),
  ),
  message(
    'jeune',
    'brandon',
    'Yo. Question ouverte : pourquoi on n’a pas de blockchain ? Je pose ça là. En vrai je l’ai déjà annoncée ce matin.',
    choix('On n’en a pas besoin', [2, 3, -7], '« Besoin », c’est tellement 2019.'),
    choix(
      'Je mets le mot quelque part',
      [-2, -4, 7],
      'Incroyable. On vient de lever 4 millions sur le mot.',
      { fonction: 'blockchain' },
    ),
  ),
  message(
    'pub',
    'cerise',
    'On a vendu un espace pub dans Phoenix ! Trente secondes de vidéo avant chaque réservation. L’annonceur vend des pompes funèbres, c’est très qualitatif.',
    choix('Pas dans mon appli', [4, 4, -7], 'Ton appli ? C’est mignon.'),
    choix('Va pour les pompes funèbres', [-3, -4, 8], 'Ils offrent 10 % à toute l’équipe !', {
      fonction: 'pub',
    }),
  ),
  message(
    'horoscope',
    'brandon',
    'Idée de ouf : l’horoscope de chaque salle. « Salle B, évitez les conflits. » L’IA de mon beau-frère peut le faire.',
    choix('Non, Brandon', [3, 2, -6], 'Typique Capricorne.'),
    choix(
      'Branche ton beau-frère',
      [-3, -5, 6],
      'Il est chaud. Il a juste besoin du mot de passe de la prod.',
      { fonction: 'horoscope' },
    ),
  ),
  message(
    'client-police',
    'client',
    'BONJOUR. LE CONTRAT DIT « APPLI RAPIDE ». JE L’AI LÂCHÉE DU TROISIÈME ÉTAGE. ELLE MET LE MÊME TEMPS QUE LES AUTRES.',
    choix('Nous allons l’alourdir', [-2, -3, 6], 'PARFAIT. JE RESTE À LA FENÊTRE.'),
    choix('Ce n’est pas le sujet', [4, 0, -7], 'MON AVOCAT EST AUSSI À LA FENÊTRE.'),
  ),
  message(
    'client-captcha',
    'client',
    'IL Y A DES ROBOTS DANS VOTRE APPLI ? MON NEVEU DIT QU’IL Y A TOUJOURS DES ROBOTS. FAITES QUELQUE CHOSE CONTRE LES ROBOTS.',
    choix('Il n’y a aucun robot', [0, 3, -6], 'C’EST EXACTEMENT CE QUE DIRAIT UN ROBOT.'),
    choix(
      'On ajoute un captcha',
      [-3, -3, 7],
      'IL ME DEMANDE DE PROUVER QUE JE SUIS UN CADRE. J’AI ÉCHOUÉ DEUX FOIS.',
      { fonction: 'captcha' },
    ),
  ),
  message(
    'liste-maillons',
    'brisac',
    'Envoyez-moi avant ce soir les 10 % les plus faibles de votre équipe. Si cela tombe sur une fraction de personne, arrondissez.',
    choix(
      'Je ne ferai pas cette liste',
      [8, 0, -9],
      'Alors je l’ai faite. Vous êtes la fraction.',
      { tous: -5 },
    ),
    choix('J’arrondis', [-10, 0, 7], 'Merci. C’est toujours plus simple quand ça vient d’un ami.', {
      tous: 12,
    }),
  ),
];
