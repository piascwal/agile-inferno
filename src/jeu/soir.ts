import { melange, type Alea } from '../moteur/hasard';
import { composeJournee } from './agenda';
import type { IdPersonnage } from './apparences';
import { encaisse, ids, subis } from './consequences';
import { embauche, secoue } from './equipe';
import type { Partie, Suite } from './etat';
import { applique, effetsReels, somme } from './jauges';
import { ouvre } from './partie';
import { RECRUES, recrue } from './recrues';
import { REGLAGES } from './reglages';
import type { Jauges } from './types';

export function chancesDeLivraison(p: Partie): number {
  const { base, poidsCode, minimum, maximum } = REGLAGES.livraison;
  const recrues = ids(p).reduce((t, id) => t + (recrue(id).livraison ?? 0), 0);
  const brut = base + p.jauges.code * poidsCode + recrues + (p.bonusNuit ?? 0);
  return Math.round(Math.max(minimum, Math.min(maximum, brut)));
}

/** Une nuit blanche : `part` (de 0 à 1) dit combien l'équipe a tapé. Ses nerfs paient. */
export function nuitBlanche(p: Partie, part: number): Suite {
  const { bonus, nerfs } = REGLAGES.livraison.nuit;
  const bonusNuit = Math.round(bonus * Math.max(0, Math.min(1, part)));
  return subis({ ...p, bonusNuit }, { effets: {}, tous: nerfs }, 'Une nuit blanche', undefined);
}

export interface Livraison extends Suite {
  readonly reussie: boolean;
  /** Tirage de 0 à 100 : réussi s'il tombe sous les chances annoncées. */
  readonly tirage: number;
}

export function livre(p: Partie, alea: Alea): Livraison {
  const tirage = alea() * 100;
  const reussie = tirage < chancesDeLivraison(p);
  const { reussite, echec } = REGLAGES.livraison;
  const effets = effetsReels(reussie ? reussite : echec, p.etage, ids(p));
  const { bonusNuit: _, ...sans } = p;
  const avant: Partie = {
    ...sans,
    livraisons: p.livraisons + (reussie ? 1 : 0),
    prime: p.prime + (reussie ? REGLAGES.prime.livraison * p.etage : 0),
    phase: p.etage >= REGLAGES.etages ? 'finale' : 'recrutement',
  };
  return { ...encaisse(avant, effets, 'Une mise en prod ratée'), reussie, tirage };
}

/** Personne à proposer si l'équipe est au complet. */
export function candidats(p: Partie, alea: Alea): IdPersonnage[] {
  if (p.equipe.length >= REGLAGES.equipeMaximum) return [];
  const libres = RECRUES.map((r) => r.id).filter(
    (id) =>
      p.disponibles.includes(id) && !p.partis.includes(id) && !p.equipe.some((c) => c.id === id),
  );
  return melange(libres, alea).slice(0, REGLAGES.recruesProposees);
}

/** Descend d'un étage : une nuit, puis les pouvoirs de l'équipe. Ces effets ne tuent jamais. */
export function descend(p: Partie, choisie: IdPersonnage | undefined, alea: Alea): Suite {
  const etage = p.etage + 1;
  const nouveaux = choisie ? [embauche(choisie, alea)] : [];
  const { nuit, parEtage } = REGLAGES.nerfs;
  const reposes = secoue(p.equipe, Math.round(nuit + parEtage * etage)).map((c) => ({
    ...c,
    nerfs: Math.min(c.nerfs, 95),
    absent: false,
  }));
  const equipe = [...reposes, ...nouveaux];
  const effets = somme(REGLAGES.repos, ...equipe.map((c) => recrue(c.id).parEtage ?? {}));
  const appliquees = applique(p.jauges, effets);
  const jauges: Jauges = {
    equipe: Math.max(1, appliquees.equipe),
    code: Math.max(1, appliquees.code),
    direction: Math.max(1, appliquees.direction),
  };
  const matin: Partie = {
    ...p,
    phase: 'journee',
    etage,
    equipe,
    jauges,
    rang: 0,
    repondu: false,
    gestes: REGLAGES.gestesParJour,
    denonce: false,
  };
  return { partie: ouvre(composeJournee(matin, alea), 0), effets, evenements: [] };
}
