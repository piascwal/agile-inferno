import type { Dossier } from '../types';
import { choix, dossier, effets } from './fabrique';

/** « Qui ? » : tes collègues sont les réponses. Leur état fait le reste. */
export const DESIGNATIONS: readonly Dossier[] = [
  dossier(
    'qui-client',
    'jeanEudes',
    'Qui va calmer le client ?',
    'Le client menace de tout annuler. Visio dans dix minutes. Il faut quelqu’un de calme, de souriant, et qui ne dira surtout pas la vérité.',
    [],
    {
      designation: {
        verbe: 'Envoyer',
        bon: {
          effets: effets([0, 0, 12]),
          resultat:
            '{cible} a dit « je comprends votre frustration » onze fois. Le client pleure de gratitude.',
          nerfs: 14,
        },
        mauvais: {
          effets: effets([-4, 0, -14]),
          resultat:
            '{cible} a dit la vérité. Le client a demandé si c’était une blague. {cible} aussi.',
          nerfs: 18,
        },
      },
    },
  ),
  dossier(
    'qui-astreinte',
    'karim',
    'Qui prend l’astreinte ?',
    'Quelqu’un doit surveiller la production cette nuit. La dernière personne d’astreinte a redémarré le mauvais serveur à 3 h du matin. C’était celui de l’hôpital.',
    [],
    {
      designation: {
        verbe: 'Réveiller',
        bon: {
          effets: effets([-3, 12, 0]),
          resultat: '{cible} a tenu la nuit. Les serveurs aussi. Les deux clignotent.',
          nerfs: 22,
        },
        mauvais: {
          effets: effets([-8, -16, 0]),
          resultat:
            '{cible} s’est endormi[|e] sur la touche Entrée. 40 000 commandes de papier toilette.',
          nerfs: 20,
        },
      },
    },
  ),
  dossier(
    'qui-coupable',
    'brisac',
    'Il me faut un coupable',
    'La production est tombée devant les investisseurs. Mme de Brisac ne cherche pas à comprendre ce qui s’est passé. Elle cherche un prénom. « Vous avez une minute, et j’en veux un seul. »',
    [
      choix(
        'Donner le tien',
        [15, 0, -17],
        'Un silence. Puis une chaise qui recule. L’équipe entière s’est levée. Elle aussi.',
        { tous: -10 },
      ),
    ],
    {
      designation: {
        verbe: 'Balancer',
        bon: {
          effets: effets([-12, 0, 13]),
          resultat:
            '{cible} a été convoqué[|e] dans la minute. En passant devant toi, [il|elle] n’a rien dit. [Il|Elle] sait.',
          nerfs: 38,
          rancune: true,
        },
      },
    },
  ),
  dossier(
    'qui-week-end',
    'regis',
    'Qui travaille ce week-end ?',
    'Le projet a 23 jours de retard. Régis veut un « volontaire » pour samedi et dimanche. Non payé, évidemment : « On ne va pas gâcher un beau geste avec de l’argent. »',
    [
      choix(
        'Refuser : personne ne viendra',
        [12, -5, -14],
        'Régis a noté « résistance au bonheur » dans ton évaluation.',
        { tous: -8 },
      ),
    ],
    {
      designation: {
        verbe: 'Désigner',
        bon: {
          effets: effets([-9, 10, 9]),
          resultat:
            '{cible} a tout livré dimanche à 23 h. Son plat était encore dans le micro-ondes.',
          nerfs: 32,
        },
        mauvais: {
          effets: effets([-10, -12, 4]),
          resultat:
            '{cible} est venu[|e]. [Il|Elle] a passé deux jours à supprimer des choses. On ne sait pas encore lesquelles.',
          nerfs: 26,
          rancune: true,
        },
      },
    },
  ),
  dossier(
    'qui-demo',
    'brandon',
    'Qui fait la démo ?',
    'Toute la direction vient voir la démo. Il faut quelqu’un qui sache cliquer sur le seul bouton qui marche, sans jamais regarder les autres.',
    [],
    {
      designation: {
        verbe: 'Pousser',
        bon: {
          effets: effets([3, 0, 14]),
          resultat:
            '{cible} a cliqué sur LE bouton. Ovation. Personne n’a demandé à en voir un deuxième.',
          nerfs: 12,
        },
        mauvais: {
          effets: effets([-4, 0, -14]),
          resultat:
            '{cible} a cliqué à côté. L’erreur était en allemand et faisait 4 mètres de haut.',
          nerfs: 20,
        },
      },
    },
  ),
  dossier(
    'qui-stagiaire',
    'solange',
    'Qui héberge le stagiaire ?',
    'Pour « réduire les coûts de structure », le stagiaire du deuxième étage doit dormir chez un membre de ton équipe. Gratuitement. Jusqu’en septembre. Solange appelle ça « l’esprit de famille ».',
    [
      choix(
        'Refuser l’esprit de famille',
        [10, 0, -12],
        'Le stagiaire dort dans la salle B. Il l’a réservée avec Phoenix. C’est notre seul utilisateur.',
        { tous: -5 },
      ),
    ],
    {
      designation: {
        verbe: 'Imposer à',
        bon: {
          effets: effets([-10, 0, 11]),
          resultat:
            'Le stagiaire est très poli. Il se lève à 4 h pour refactorer la cuisine {de cible}.',
          nerfs: 26,
        },
      },
    },
  ),
  dossier(
    'qui-audit',
    'ingrid',
    'Qui relit le code critique ?',
    'Le module de paiement doit être audité. 9 000 lignes, dont une qui envoie 1 centime par transaction sur un compte aux îles Caïmans. Il faut quelqu’un d’encore capable de lire.',
    [],
    {
      designation: {
        verbe: 'Confier à',
        bon: {
          effets: effets([0, 15, 0]),
          resultat:
            '{cible} a trouvé la ligne. Elle est signée du directeur financier. On va faire comme si non.',
          nerfs: 14,
        },
        mauvais: {
          effets: effets([-4, -13, 0]),
          resultat: '{cible} a tout validé, et ajouté une deuxième ligne. Avec son propre RIB.',
          nerfs: 8,
        },
      },
    },
  ),
  dossier(
    'qui-photo',
    'cerise',
    'Qui pose pour l’affiche ?',
    'Cerise prépare une campagne : « Chez BigCorp, je m’épanouis. » Elle a besoin d’un visage heureux. Elle a fait le tour de l’étage, et elle est revenue avec une photo de banque d’images.',
    [
      choix(
        'Prendre la banque d’images',
        [3, 0, -5],
        'Le mannequin a porté plainte pour atteinte à son image.',
      ),
    ],
    {
      designation: {
        verbe: 'Proposer',
        bon: {
          effets: effets([-2, 0, 12]),
          resultat:
            '{cible} est en quatre mètres sur trois dans le métro. Sa mère a appelé. Elle s’inquiète.',
          nerfs: 14,
        },
        mauvais: {
          effets: effets([-6, 0, -9]),
          resultat:
            'La photo {de cible} est maintenant utilisée par une campagne de prévention du burn-out.',
          nerfs: 14,
        },
      },
    },
  ),
];
