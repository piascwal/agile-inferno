import type { IdPersonnage } from './apparences';
import type { Coequipier } from './equipe';
import type { Attitude, Effets, IdFin, IdFonction, Jauge, Jauges } from './types';

export type Phase = 'journee' | 'depart' | 'livraison' | 'recrutement' | 'finale' | 'fini';

export interface DossierPose {
  readonly id: string;
  readonly cible?: IdPersonnage;
}

/** Un message ou un coup de fil prévu aujourd'hui, `dans` secondes après l'ouverture du dossier `rang`. */
export interface Prevu {
  readonly genre: 'message' | 'appel';
  readonly id: string;
  readonly rang: number;
  readonly dans: number;
  readonly de?: IdPersonnage;
  readonly cible?: IdPersonnage;
}

export interface MessageRecu {
  readonly cle: number;
  readonly id: string;
  readonly de: IdPersonnage;
  readonly cible?: IdPersonnage;
  readonly etage: number;
  readonly duree: number;
  readonly reste: number;
  readonly etat: 'attente' | 'repondu' | 'ignore';
  /** Ta réponse, puis la sienne. */
  readonly reponse?: string;
  readonly retour?: string;
}

export interface Appel {
  readonly id: string;
  readonly reste: number;
}

export interface Partie {
  readonly phase: Phase;
  readonly etage: number;
  readonly jauges: Jauges;
  readonly equipe: readonly Coequipier[];
  readonly partis: readonly IdPersonnage[];
  readonly agenda: readonly DossierPose[];
  readonly rang: number;
  /** Secondes restantes pour le dossier ouvert ; absent : rien ne presse. */
  readonly reste?: number;
  readonly duree?: number;
  /** Le dossier ouvert a sa réponse : on lit le résultat. */
  readonly repondu: boolean;
  readonly appel?: Appel;
  readonly prevus: readonly Prevu[];
  readonly suites: readonly { readonly id: string; readonly dans: number }[];
  readonly vengeances: readonly IdPersonnage[];
  readonly chlack: readonly MessageRecu[];
  readonly vus: readonly string[];
  readonly gestes: number;
  readonly denonce: boolean;
  readonly attitude: Attitude;
  readonly fonctions: readonly IdFonction[];
  readonly bonusNuit?: number;
  readonly prime: number;
  readonly decisions: number;
  readonly denonciations: number;
  readonly ignores: number;
  readonly livraisons: number;
  readonly premiereFois: boolean;
  readonly disponibles: readonly IdPersonnage[];
  readonly fin?: IdFin;
  /** Ce qui a vidé la jauge fatale. */
  readonly coupDeGrace?: { readonly jauge: Jauge; readonly cause: string };
}

/** Ce que l'interface doit raconter, dans l'ordre. */
export type Evenement =
  | { readonly type: 'message' | 'ignore'; readonly cle: number }
  | { readonly type: 'appel' }
  | { readonly type: 'burnout' | 'depart' | 'fusible'; readonly qui: IdPersonnage }
  | { readonly type: 'fonction'; readonly id: IdFonction };

export interface Suite {
  readonly partie: Partie;
  readonly effets: Effets;
  readonly evenements: readonly Evenement[];
}
