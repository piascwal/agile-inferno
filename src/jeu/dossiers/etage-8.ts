import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const FRAUDE: readonly Dossier[] = [
  dossier(
    'indicateur',
    'regis',
    'L’indicateur est rouge',
    'Tous les indicateurs du projet sont rouges et le comité est dans dix minutes. Régis te tend la souris : « Je ne te demande pas de mentir. Je te demande une couleur. »',
    [
      choix(
        'Tout passer en vert',
        [-6, -7, 15],
        'Le projet n’a jamais été aussi vert. On te retire deux développeurs, puisque tout va bien.',
        { suite: { id: 'suite-vert', dans: 3 } },
      ),
      choix(
        'Laisser le rouge',
        [8, 3, -16],
        'Le comité a demandé qui avait choisi cette couleur « agressive ». Tout le monde t’a regardé.',
      ),
      choix(
        'Inventer le « vert foncé »',
        [2, -4, 5],
        'Il s’agit de rouge. Le comité félicite l’équipe pour cette nuance.',
      ),
    ],
  ),
  dossier(
    'burndown',
    'bastien',
    'La courbe qui monte',
    'La courbe du travail restant devrait descendre. Elle monte comme le Bitcoin un jour d’annonce. Bastien a expliqué au comité que c’était « une saine expansion de l’ambition ». Ils ont applaudi.',
    [
      choix(
        'Retourner le graphique',
        [3, -7, 11],
        'Le projet se termine désormais en 2019. Félicitations de la direction.',
      ),
      choix(
        'Geler toutes les nouvelles demandes',
        [9, 7, -13],
        'Priscillia tremble. Elle n’a pas dit oui depuis onze minutes.',
        { tous: -7 },
      ),
      choix(
        'Compter chaque ticket trois fois',
        [-7, 0, 9],
        'Vous êtes l’équipe la plus productive d’Europe. On double donc vos objectifs.',
        { tous: 9 },
      ),
    ],
  ),
  dossier(
    'desabonnement',
    'cerise',
    'Le bouton « Se désabonner »',
    'Cerise a dessiné le nouveau parcours pour se désabonner : onze pages, une énigme, un appel à un numéro qui n’existe pas, et à la fin un bouton blanc sur fond blanc. « C’est de l’UX émotionnelle. »',
    [
      choix(
        'Tout développer, énigme comprise',
        [-11, -5, 14],
        '+300 % de fidélité. Un homme est abonné depuis sept semaines contre son gré. Il écrit des poèmes.',
        { fonction: 'cookies' },
      ),
      choix(
        'Rendre le bouton visible',
        [8, 5, -13],
        'Tout le monde a cliqué dessus. Y compris la moitié de la direction.',
      ),
      choix(
        'Laisser le bouton, mais il réabonne',
        [-9, -3, 11],
        'L’association de consommateurs a envoyé un mail. Elle est abonnée aussi.',
        { fonction: 'newsletter' },
      ),
    ],
  ),
  dossier(
    'gps',
    'regis',
    'Le télétravail géolocalisé',
    'Régis a fait installer un logiciel espion. D’après lui, {cible} télétravaille à 84 km de son domicile. « On coupe son salaire, ou on lui coupe d’abord Internet, pour lui laisser une chance ? »',
    [
      choix(
        'Répondre que le travail est fait et que c’est tout',
        [12, 0, -12],
        'Régis a regardé ton propre point GPS. Il a souri. Tu étais aux toilettes.',
        { nerfs: -12 },
      ),
      choix(
        'Transmettre à la RH',
        [-14, 0, 11],
        '{cible} s’occupait de sa mère à l’hôpital. La RH a envoyé des fleurs. Déduites de la paie.',
        { nerfs: 34, rancune: true },
      ),
      choix(
        'Attacher le GPS de tout le monde à un pigeon',
        [11, -3, -7],
        'L’équipe se trouve en Belgique. Productivité jugée « migratoire ».',
        { tous: -6 },
      ),
    ],
    { cible: true },
  ),
  dossier(
    'iso',
    'consultant',
    'L’audit surprise',
    'Maître Yvon vient auditer votre documentation. Elle n’existe pas. Il commence dans vingt minutes. Il propose aussi, pour 9 000 €, de « trouver l’expérience satisfaisante ».',
    [
      choix(
        'Payer les 9 000 €',
        [-7, 0, 10],
        'Certification obtenue. Le diplôme mentionne une autre entreprise. Il est très beau.',
      ),
      choix(
        'Faire générer 400 pages par l’IA',
        [0, -7, 9],
        'Il a tout lu. Le chapitre 6 est une recette de blanquette. Il l’a validée.',
      ),
      choix('Dire la vérité', [6, 7, -15], 'Il n’avait pas de case pour ça. Il a dû s’asseoir.'),
    ],
  ),
];
