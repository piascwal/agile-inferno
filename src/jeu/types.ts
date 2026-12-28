import type { IdPersonnage } from './apparences';

export const JAUGES = ['equipe', 'code', 'direction'] as const;
export type Jauge = (typeof JAUGES)[number];
export type Jauges = Readonly<Record<Jauge, number>>;
export type Effets = Readonly<Partial<Record<Jauge, number>>>;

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

/** Ce que la direction retient de toi pendant le feuilleton du plan social. */
export type Attitude = 'nie' | 'enquete' | 'laisse' | 'prepare';

/**
 * Les textes peuvent contenir {cible} (un collègue visé), {de cible}, {que cible}, et des accords
 * [masculin|féminin] qui suivent son genre.
 */
export interface Choix {
  readonly texte: string;
  readonly effets: Effets;
  /** Ce qui se passe ensuite : une phrase dans un dossier, une réponse dans Chlack. */
  readonly resultat: string;
  /** Tension ajoutée (ou retirée) au collègue visé. */
  readonly nerfs?: number;
  /** Tension ajoutée (ou retirée) à toute l'équipe. */
  readonly tous?: number;
  /** Le collègue visé s'en souviendra. */
  readonly rancune?: boolean;
  /** Le collègue visé quitte l'entreprise. */
  readonly depart?: boolean;
  /** Ajoute une fonction absurde à l'appli Phoenix. */
  readonly fonction?: IdFonction;
  /** Un message arrivera dans `dans` décisions. */
  readonly suite?: { readonly id: string; readonly dans: number };
  readonly attitude?: Attitude;
  /** Conclut la partie sur cette fin. */
  readonly fin?: 'trone' | 'escalier';
}

/** Un choix de personne : chaque collègue devient une réponse. */
export interface Designation {
  /** Verbe du bouton : « Envoyer » donne « Envoyer Karim ». */
  readonly verbe: string;
  /** Si la personne tient le coup. */
  readonly bon: Omit<Choix, 'texte'>;
  /** Si elle est à bout ou rancunière. Absent : l'issue est toujours la même. */
  readonly mauvais?: Omit<Choix, 'texte'>;
}

export interface Dossier {
  readonly id: string;
  readonly qui: IdPersonnage;
  readonly titre: string;
  readonly texte: string;
  readonly choix: readonly Choix[];
  /** Le texte vise un collègue tiré au sort. */
  readonly cible?: boolean;
  readonly designation?: Designation;
  /** Coup de fil : il s'impose et le temps est compté. */
  readonly appel?: boolean;
}

export interface Message {
  readonly id: string;
  /** « collegue » : un membre de l'équipe tiré au sort. */
  readonly de: IdPersonnage | 'collegue';
  readonly texte: string;
  readonly choix: readonly [Choix, Choix];
  /** N'arrive que si ce personnage est dans l'équipe. */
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
