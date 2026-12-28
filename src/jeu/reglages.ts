import type { Effets, Jauges } from './types';

/** Tous les curseurs d'équilibrage. `npm run equilibrage` montre leur effet. */
export const REGLAGES = {
  depart: { equipe: 55, code: 55, direction: 55 } satisfies Jauges,
  maximum: 100,
  etages: 9,
  cartesParEtage: 5,
  cartesDuTheme: 3,
  /** Chaque étage descendu alourdit les pertes d'autant. */
  durcissement: 0.08,
  /** Multiplicateur général des pertes. */
  severite: 1.25,
  /** Le week-end, entre deux étages. */
  repos: { equipe: 2, code: 0, direction: 0 } satisfies Effets,
  /** Bonus de départ sur la jauge qui t'a perdu la fois d'avant. */
  cicatrice: 10,
  /** Niveau de la jauge vide après le sacrifice du stagiaire. */
  sursis: 25,
  seuilDanger: 25,
  livraison: {
    base: 28,
    poidsCode: 0.7,
    minimum: 5,
    maximum: 95,
    test: { bonus: 20, cout: { direction: -8 } satisfies Effets },
    reussite: { equipe: 4, direction: 10 } satisfies Effets,
    echec: { equipe: -8, direction: -13 } satisfies Effets,
  },
  prime: { decision: 40, livraison: 500 },
  secondesUrgence: 9,
  recruesProposees: 3,
  /** Au-delà, l'équipe refuse de laisser son chef descendre seul. */
  seuilMutinerie: 65,
} as const;
