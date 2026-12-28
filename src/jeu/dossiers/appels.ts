import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

/** Coups de fil : ils coupent la parole à tout le reste. */
export const APPELS: readonly Dossier[] = [
  dossier(
    'appel-urgent',
    'client',
    'Le Client appelle',
    'BONJOUR, C’EST URGENT. JE NE SAIS PAS ENCORE CE QUE C’EST, MAIS C’EST TRÈS URGENT ET C’EST DE VOTRE FAUTE.',
    [
      choix(
        '« On est déjà dessus »',
        [-4, 0, 9],
        '« ENFIN QUELQU’UN DE COMPÉTENT. » Tu ignores toujours de quoi il s’agissait.',
      ),
      choix(
        'Imiter un tunnel',
        [8, 0, -10],
        'Il connaît l’adresse. Il sait qu’il n’y a pas de tunnel. Il y a un parking.',
      ),
    ],
    { appel: true },
  ),
  dossier(
    'appel-prod',
    'karim',
    'Karim appelle',
    'La production est en feu. Non, vraiment : il y a de la fumée. Je coupe tout, ou j’attends la validation du comité de changement, jeudi ?',
    [
      choix(
        '« Coupe tout ! »',
        [3, 7, -12],
        'Coupé. Le comité de changement est très déçu de ne pas avoir été convié à l’incendie.',
      ),
      choix(
        '« On respecte le processus »',
        [-9, -13, 9],
        'Le processus a brûlé en premier. Il était en papier.',
      ),
    ],
    { appel: true },
  ),
  dossier(
    'appel-dg',
    'brisac',
    'Mme de Brisac appelle',
    'Je suis en Suisse, au téléphone avec un journaliste. Il me demande si nos données sont en sécurité. Je lui dis oui ? Vous avez quatre secondes.',
    [
      choix(
        '« Oui »',
        [-2, -5, 11],
        'C’est en première page. Le titre contient le mot « oui » entre guillemets.',
      ),
      choix(
        '« Définissez “sécurité” »',
        [6, 4, -13],
        'Elle a raccroché. Le journaliste, lui, vous a rappelé trois fois.',
      ),
    ],
    { appel: true },
  ),
  dossier(
    'appel-commercial',
    'jeanEudes',
    'Jean-Eudes appelle',
    'Je suis avec un prospect, ne raccroche pas ! Il demande si l’appli marche aussi sur une montre, un frigo et dans l’espace. J’ai dit oui aux trois. Confirme, vite.',
    [
      choix(
        'Confirmer',
        [-9, -8, 13],
        'Signé. Il y a une clause « espace ». Elle est contraignante.',
      ),
      choix(
        'Rire très fort jusqu’à ce qu’il raccroche',
        [10, 0, -10],
        'Le prospect a ri aussi. Il a signé chez le concurrent, mais il t’a ajouté sur LinkedIn.',
      ),
    ],
    { appel: true },
  ),
];
