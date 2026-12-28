import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const AVARICE: readonly Dossier[] = [
  dossier(
    'facture-cloud',
    'patrice',
    'La facture AWS a pris 340 %',
    'La facture du cloud a explosé. Patrice propose d’éteindre les serveurs la nuit, « comme les lumières ». Il a déjà le doigt sur le bouton et il est 21 h.',
    [
      choix('Le laisser éteindre', [5, -14, 12], 'Économie : 400 €. Perte : le Japon.', {
        suite: { id: 'suite-japon', dans: 3 },
      }),
      choix(
        'Lancer un vrai audit des coûts',
        [-7, 10, -4],
        '80 % de la facture vient d’un serveur Minecraft. Il est au nom du CTO.',
      ),
      choix(
        'Lui envoyer un tableau Excel très convaincant et entièrement faux',
        [0, -5, 11],
        'Il l’a imprimé en A3. Ton faux tableau est maintenant le budget officiel.',
      ),
    ],
  ),
  dossier(
    'augmentation',
    'solange',
    'Le prêt immobilier',
    '{cible} demande une augmentation. Solange se penche vers toi : « On sait qu’[il|elle] a un énorme prêt sur le dos. [Il|Elle] ne peut pas partir. Donc c’est non, mais avec le sourire. »',
    [
      choix(
        'Accorder l’augmentation quand même',
        [12, 0, -14],
        '{cible} a +2 %. Solange a retenu ton nom, et elle l’a souligné.',
        { nerfs: -25 },
      ),
      choix(
        'Dire non avec le sourire',
        [-12, 0, 9],
        '{cible} a souri aussi. C’était pire que des cris.',
        { nerfs: 28 },
      ),
      choix(
        'Lui offrir un badge « Warrior » sur Chlack',
        [-9, 0, 10],
        '[Il|Elle] l’a montré à sa banque. La banque a ri.',
        { nerfs: 20 },
      ),
    ],
    { cible: true },
  ),
  dossier(
    'rancon',
    'karim',
    'La rançon',
    'Un pirate a chiffré tout le code source et réclame 2 bitcoins. Le CTO hésite, mais pas pour l’argent : il se demande si repartir de zéro n’effacerait pas enfin dix ans de dette technique.',
    [
      choix(
        'Payer la rançon',
        [0, 4, -14],
        'Le pirate a tout rendu, avec 14 bugs corrigés et un mot : « Courage. »',
      ),
      choix(
        'Restaurer les sauvegardes',
        [-9, 6, -6],
        'La dernière date du 12 mars. Personne ne sait de quelle année.',
        { tous: 8 },
      ),
      choix(
        'Laisser le pirate garder le code',
        [8, 13, -17],
        'Il a rappelé le lendemain pour qu’on le reprenne.',
      ),
    ],
  ),
  dossier(
    'abonnement',
    'brisac',
    'La salle devient payante',
    'Mme de Brisac a eu une idée sous la douche : faire payer nos propres employés 9,99 € pour réserver une salle. « Ils ont un salaire. C’est donc un marché. »',
    [
      choix(
        'Développer le paiement dans la journée',
        [-14, -3, 15],
        'Les équipes se réunissent dans la cage d’escalier. Elle réfléchit à un tarif escalier.',
        { tous: 8, fonction: 'abonnement' },
      ),
      choix(
        'Refuser net',
        [12, 0, -16],
        'Elle a regardé ta chaise. Longuement. Comme si elle était déjà vide.',
        { tous: -4 },
      ),
      choix(
        'Proposer un essai gratuit de trente ans',
        [6, -4, 3],
        'Elle a adoré « essai ». Personne ne lui a lu la suite de la phrase.',
      ),
    ],
  ),
  dossier(
    'freelance',
    'patrice',
    'Le consultant à 700 € par jour',
    'Un freelance facture 700 € par jour depuis huit mois. Personne ne l’a jamais vu. Patrice veut savoir ce qu’il fait. Toi aussi. En cherchant son bureau, tu trouves une plante avec un badge à son nom.',
    [
      choix(
        'Le défendre : « Il est sur un sujet de fond »',
        [3, -7, 7],
        'Il l’a appris et t’a envoyé un pouce. Facturé 90 €.',
      ),
      choix(
        'Le virer et garder la plante',
        [-3, 5, 6],
        'La plante livre plus. Elle passe chef de projet au prochain trimestre.',
      ),
      choix(
        'Demander à prendre son poste',
        [7, 0, -12],
        'Refusé : « Il a un profil très rare. » C’est vrai, on ne l’a jamais vu.',
      ),
    ],
  ),
];
