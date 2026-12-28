import type { IdPersonnage } from '../src/jeu/apparences';
import {
  candidats,
  carteCourante,
  chancesDeLivraison,
  commence,
  decide,
  descend,
  effetsAffiches,
  livre,
  teste,
  type Partie,
} from '../src/jeu/partie';
import { applique } from '../src/jeu/jauges';
import { RECRUES, RECRUES_DE_DEPART } from '../src/jeu/recrues';
import type { Cote } from '../src/jeu/types';
import { creeAlea, type Alea } from '../src/moteur/hasard';

export interface Joueur {
  readonly choisit: (p: Partie, alea: Alea) => Cote;
  readonly prudent: boolean;
}

const plusBasse = (p: Partie, cote: Cote): number => {
  const j = applique(p.jauges, effetsAffiches(p, carteCourante(p)[cote]));
  return Math.min(j.equipe, j.code, j.direction) + (j.equipe + j.code + j.direction) / 30;
};

const reflechi = (p: Partie): Cote =>
  plusBasse(p, 'gauche') >= plusBasse(p, 'droite') ? 'gauche' : 'droite';

export const HASARDEUX: Joueur = {
  choisit: (_, alea) => (alea() < 0.5 ? 'gauche' : 'droite'),
  prudent: false,
};
/** Regarde les jauges trois fois sur quatre. */
export const NORMAL: Joueur = {
  choisit: (p, alea) => (alea() < 0.75 ? reflechi(p) : HASARDEUX.choisit(p, alea)),
  prudent: true,
};
export const EXPERT: Joueur = { choisit: reflechi, prudent: true };

export function joue(
  joueur: Joueur,
  graine: number,
  disponibles: readonly IdPersonnage[] = RECRUES.slice(0, RECRUES_DE_DEPART).map((r) => r.id),
): Partie {
  const alea = creeAlea(graine);
  let p = commence({ disponibles }, alea);
  while (p.phase !== 'fini') {
    if (p.phase === 'livraison') {
      if (joueur.prudent && !p.teste && chancesDeLivraison(p) < 70 && p.jauges.direction > 40)
        p = teste(p).partie;
      p = livre(p, alea).partie;
    } else if (p.phase === 'recrutement') {
      p = descend(p, candidats(p, alea)[0], alea).partie;
    } else {
      p = decide(p, joueur.choisit(p, alea), alea).partie;
    }
  }
  return p;
}
