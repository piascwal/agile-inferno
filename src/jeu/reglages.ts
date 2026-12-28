import type { Effets, Jauges } from './types';

/** Tous les curseurs d'équilibrage. `npm run equilibrage` montre leur effet. */
export const REGLAGES = {
  depart: { equipe: 60, code: 60, direction: 60 } satisfies Jauges,
  maximum: 100,
  etages: 9,
  /** Dossiers du thème de l'étage, en plus d'un « Qui ? » ou d'un épisode du plan social. */
  dossiersDuTheme: 3,
  /** Chaque étage descendu alourdit les pertes d'autant. */
  durcissement: 0.09,
  /** Multiplicateur général des pertes. */
  severite: 1.27,
  /** La nuit, entre deux étages : les gens dorment, le code pourrit. */
  repos: { equipe: 3, code: -7, direction: 0 } satisfies Effets,
  /** Bonus de départ sur la jauge qui t'a perdu la fois d'avant. */
  cicatrice: 10,
  /** Niveau de la jauge vide après le sacrifice du stagiaire. */
  sursis: 25,
  seuilDanger: 25,
  equipeDeDepart: 4,
  equipeMaximum: 6,
  nerfs: {
    depart: 12,
    ecart: 26,
    tendu: 38,
    bout: 68,
    /** Une nuit de sommeil détend, mais chaque étage pèse un peu plus. */
    nuit: -10,
    parEtage: 1.5,
    burnout: { equipe: -11 } satisfies Effets,
  },
  /** Gestes envers l'équipe. */
  gestesParJour: 2,
  gestes: {
    cafe: { nerfs: -26, effets: {} satisfies Effets },
    conge: { nerfs: -60, effets: { direction: -5 } satisfies Effets },
    denonce: { nerfs: 38, tous: 5, effets: { direction: 15, equipe: -9 } satisfies Effets },
    vire: { nerfs: 0, tous: 14, effets: { direction: 9, equipe: -13 } satisfies Effets },
  },
  /** Secondes pour décider. */
  temps: {
    dossier: 50,
    dossierParEtage: -1.8,
    premiersPas: 90,
    message: 52,
    messageParEtage: -1.8,
    appel: 16,
    /** Sans chronomètre, chaque décision fait passer ce temps-là pour les messages. */
    parDecision: 16,
    alerte: 10,
  },
  messagesParJour: { base: 2, tousLesEtages: 3 },
  messagesEnAttente: 3,
  chanceAppel: 0.55,
  /** Chances qu'un collègue dénoncé se venge le lendemain. */
  chanceVengeance: 0.7,
  livraison: {
    base: 10,
    poidsCode: 0.7,
    minimum: 5,
    maximum: 95,
    nuit: { bonus: 25, nerfs: 14, secondes: 5, touches: 24 },
    reussite: { equipe: 5, direction: 10 } satisfies Effets,
    echec: { equipe: -8, direction: -14 } satisfies Effets,
  },
  prime: { decision: 40, livraison: 500, denonciation: 250 },
  recruesProposees: 3,
  /** Au-delà, l'équipe refuse de laisser son chef descendre seul. */
  seuilMutinerie: 65,
} as const;
