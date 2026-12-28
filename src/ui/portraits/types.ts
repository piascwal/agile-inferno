export type Cheveux =
  | 'courts'
  | 'gomines'
  | 'chignon'
  | 'carre'
  | 'longs'
  | 'frises'
  | 'epis'
  | 'couronne'
  | 'raie'
  | 'queue'
  | 'rases';

export type Tenue =
  'costume' | 'colroule' | 'capuche' | 'tshirt' | 'chemise' | 'gilet' | 'tailleur';

export type Bouche =
  'sourire' | 'dents' | 'plate' | 'moue' | 'rictus' | 'ouverte' | 'pincee' | 'crocs';

export type Accessoire =
  | 'lunettesRondes'
  | 'lunettesCarrees'
  | 'lunettesNoires'
  | 'casque'
  | 'oreillette'
  | 'postits'
  | 'badge'
  | 'moustache'
  | 'barbe'
  | 'bouc'
  | 'casquette'
  | 'beret'
  | 'boucles'
  | 'perles'
  | 'visiere'
  | 'monocle'
  | 'aureole'
  | 'cernes'
  | 'joues'
  | 'cigare';

export type Motif = 'rayons' | 'points' | 'bandes' | 'grille' | 'ondes';

/** Proportions du visage, en unités du dessin (320 × 340). */
export interface Visage {
  /** Demi-largeur aux tempes. */
  readonly tempes: number;
  /** Demi-largeur à la mâchoire. */
  readonly machoire: number;
  /** Demi-largeur du menton. */
  readonly menton: number;
  readonly haut: number;
  readonly bas: number;
}

export interface Yeux {
  readonly taille: number;
  readonly ecart: number;
  /** Part de l'œil couverte par la paupière : 0 = écarquillé, 1 = fermé. */
  readonly paupiere: number;
  readonly pupille: number;
  readonly iris?: string;
  readonly blanc?: string;
}

export interface Humain {
  readonly genre: 'humain';
  readonly peau: string;
  readonly visage: Visage;
  readonly yeux: Yeux;
  /** Inclinaison des sourcils en degrés : positif = en colère, négatif = inquiet. */
  readonly sourcils: number;
  readonly bouche: Bouche;
  readonly cheveux: Cheveux;
  readonly couleurCheveux: string;
  readonly tenue: Tenue;
  readonly couleurTenue: string;
  readonly couleurDetail: string;
  readonly cornes?: number;
  readonly accessoires?: readonly Accessoire[];
}

export interface Creature {
  readonly genre: 'fantome' | 'robot' | 'machine' | 'telephone';
}

export interface Apparence {
  readonly fond: readonly [string, string];
  readonly motif: Motif;
  readonly modele: Humain | Creature;
}
