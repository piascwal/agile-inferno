import type { IdPersonnage } from './apparences';

export const JAUGES = ['equipe', 'code', 'direction'] as const;
export type Jauge = (typeof JAUGES)[number];
export type Jauges = Readonly<Record<Jauge, number>>;
export type Effets = Readonly<Partial<Record<Jauge, number>>>;

export type Cote = 'gauche' | 'droite';

export type IdFonction =
  | 'ia'
  | 'cookies'
  | 'blockchain'
  | 'pub'
  | 'neige'
  | 'captcha'
  | 'rose'
  | 'newsletter'
  | 'avatar'
  | 'horoscope'
  | 'abonnement'
  | 'confettis';

export interface Choix {
  readonly texte: string;
  readonly effets: Effets;
  /** Ce qui claque à l'écran une fois la décision prise. */
  readonly replique: string;
  /** Pari : les effets sont cachés, et remplacés par ceux-ci si le sort est contraire. */
  readonly siPerdu?: { readonly effets: Effets; readonly replique: string };
  /** Ajoute une fonction absurde à l'appli Phoenix. */
  readonly fonction?: IdFonction;
  /** Une recrue au hasard quitte l'équipe. */
  readonly depart?: boolean;
  /** Une carte reviendra te hanter dans `dans` décisions. */
  readonly suite?: { readonly id: string; readonly dans: number };
  /** Conclut la partie sur cette fin. */
  readonly fin?: 'trone' | 'escalier';
}

export interface Carte {
  readonly id: string;
  readonly qui: IdPersonnage;
  readonly texte: string;
  readonly gauche: Choix;
  readonly droite: Choix;
  /** Compte à rebours : sans réponse, c'est la gauche qui part. */
  readonly urgente?: boolean;
  /** N'apparaît que si ce personnage est dans l'équipe. */
  readonly recrue?: IdPersonnage;
}

export interface Etage {
  readonly numero: number;
  readonly cercle: string;
  readonly sprint: string;
  readonly mot: string;
}

export interface Recrue {
  readonly id: IdPersonnage;
  readonly phrase: string;
  readonly pouvoir: string;
  /** Appliqué à chaque arrivée à un étage. */
  readonly parEtage?: Effets;
  /** Multiplicateur des pertes sur une jauge (0,7 = 30 % de pertes en moins). */
  readonly pertes?: Effets;
  /** Points de réussite en plus ou en moins à la mise en prod. */
  readonly livraison?: number;
  /** Se fait virer à ta place, une fois. */
  readonly fusible?: boolean;
}

export type IdFin =
  | 'desertion'
  | 'syndicat'
  | 'singularite'
  | 'cobol'
  | 'powerpoint'
  | 'reorg'
  | 'trone'
  | 'escalier'
  | 'mutinerie';

export interface Fin {
  readonly id: IdFin;
  readonly titre: string;
  readonly texte: string;
  readonly victoire: boolean;
}
