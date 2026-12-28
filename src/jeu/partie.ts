import { melange, type Alea } from '../moteur/hasard';
import type { IdPersonnage } from './apparences';
import { FINALE, carteParId } from './cartes';
import { finDeDefaite } from './fins';
import { applique, effetsReels, jaugeVide, somme } from './jauges';
import { composeEtage } from './pioche';
import { RECRUES, recrue } from './recrues';
import { REGLAGES } from './reglages';
import type { Carte, Choix, Cote, Effets, IdFin, IdFonction, Jauge, Jauges } from './types';

export type Phase = 'cartes' | 'livraison' | 'recrutement' | 'finale' | 'fini';

export interface Partie {
  readonly phase: Phase;
  readonly etage: number;
  readonly jauges: Jauges;
  readonly pioche: readonly string[];
  readonly rang: number;
  readonly vues: readonly string[];
  readonly suites: readonly { readonly id: string; readonly dans: number }[];
  readonly equipe: readonly IdPersonnage[];
  readonly fonctions: readonly IdFonction[];
  readonly prime: number;
  readonly decisions: number;
  readonly livraisons: number;
  readonly teste: boolean;
  readonly premiereFois: boolean;
  readonly disponibles: readonly IdPersonnage[];
  readonly fin?: IdFin;
  /** Ce qui a vidé la jauge fatale. */
  readonly coupDeGrace?: { readonly jauge: Jauge; readonly cause: string };
}

/** Ce que l'interface doit raconter après une action. */
export interface Suite {
  readonly partie: Partie;
  readonly effets: Effets;
  readonly replique?: string;
  readonly fonction?: IdFonction;
  readonly parti?: IdPersonnage;
  readonly fusible?: IdPersonnage;
}

export interface Depart {
  readonly disponibles: readonly IdPersonnage[];
  readonly premiereFois?: boolean;
  readonly cicatrice?: Jauge;
}

export function commence(depart: Depart, alea: Alea): Partie {
  const bonus: Effets = depart.cicatrice ? { [depart.cicatrice]: REGLAGES.cicatrice } : {};
  const premiereFois = depart.premiereFois ?? false;
  return {
    phase: 'cartes',
    etage: 1,
    jauges: applique(REGLAGES.depart, bonus),
    pioche: composeEtage(1, [], [], premiereFois, alea),
    rang: 0,
    vues: [],
    suites: [],
    equipe: [],
    fonctions: [],
    prime: 0,
    decisions: 0,
    livraisons: 0,
    teste: false,
    premiereFois,
    disponibles: depart.disponibles,
  };
}

export function carteCourante(p: Partie): Carte {
  if (p.phase === 'finale') return FINALE;
  const id = p.pioche[p.rang];
  if (id === undefined) throw new Error('Plus de carte à cet étage');
  return carteParId(id);
}

export function effetsAffiches(p: Partie, choix: Choix): Effets {
  return effetsReels(choix.effets, p.etage, p.equipe);
}

/** Applique des effets, puis sacrifie le stagiaire ou termine la partie si une jauge se vide. */
function encaisse(p: Partie, effets: Effets, cause: string): Omit<Suite, 'effets'> {
  const jauges = applique(p.jauges, effets);
  const vide = jaugeVide(jauges);
  if (!vide) return { partie: { ...p, jauges } };
  const fusible = p.equipe.find((id) => recrue(id).fusible);
  if (fusible) {
    const sauvees = { ...jauges };
    for (const j of ['equipe', 'code', 'direction'] as const) {
      if (sauvees[j] <= 0) sauvees[j] = REGLAGES.sursis;
    }
    const equipe = p.equipe.filter((id) => id !== fusible);
    return { partie: { ...p, jauges: sauvees, equipe }, fusible };
  }
  const fin = finDeDefaite(vide, p.etage);
  return { partie: { ...p, jauges, phase: 'fini', fin, coupDeGrace: { jauge: vide, cause } } };
}

/** Avance les conséquences semées et glisse la première arrivée à terme sur la carte suivante. */
function planifie(p: Partie, choix: Choix): Partie {
  let suites = p.suites.map((s) => ({ ...s, dans: s.dans - 1 }));
  const pioche = [...p.pioche];
  const rang = p.rang + 1;
  const due = suites.find((s) => s.dans <= 0);
  if (due && rang < pioche.length) {
    pioche[rang] = due.id;
    suites = suites.filter((s) => s !== due);
  }
  if (choix.suite) suites.push(choix.suite);
  return { ...p, suites, pioche, rang, phase: rang >= pioche.length ? 'livraison' : 'cartes' };
}

function conclut(p: Partie, choix: Choix): Suite {
  const ensemble = choix.fin === 'escalier' && p.jauges.equipe >= REGLAGES.seuilMutinerie;
  const fin: IdFin = ensemble ? 'mutinerie' : (choix.fin ?? 'trone');
  return { partie: { ...p, phase: 'fini', fin }, effets: {}, replique: choix.replique };
}

export function decide(p: Partie, cote: Cote, alea: Alea): Suite {
  const carte = carteCourante(p);
  const choix = carte[cote];
  if (p.phase === 'finale') return conclut(p, choix);

  const perdu = choix.siPerdu && alea() < 0.5 ? choix.siPerdu : undefined;
  const effets = effetsReels(perdu?.effets ?? choix.effets, p.etage, p.equipe);
  const candidats = p.equipe.filter((id) => id === carte.recrue);
  const parti = choix.depart ? candidats[0] : undefined;
  const { fonction } = choix;
  const avant: Partie = {
    ...p,
    vues: [...p.vues, carte.id],
    decisions: p.decisions + 1,
    prime: p.prime + REGLAGES.prime.decision * p.etage,
    equipe: p.equipe.filter((id) => id !== parti),
    fonctions:
      fonction && !p.fonctions.includes(fonction) ? [...p.fonctions, fonction] : p.fonctions,
  };
  const { partie, fusible } = encaisse(avant, effets, choix.texte);
  return {
    partie: partie.phase === 'fini' ? partie : planifie(partie, choix),
    effets,
    replique: perdu?.replique ?? choix.replique,
    ...(fonction && { fonction }),
    ...(parti && { parti }),
    ...(fusible && { fusible }),
  };
}

export function chancesDeLivraison(p: Partie): number {
  const { base, poidsCode, minimum, maximum, test } = REGLAGES.livraison;
  const recrues = p.equipe.reduce((t, id) => t + (recrue(id).livraison ?? 0), 0);
  const brut = base + p.jauges.code * poidsCode + recrues + (p.teste ? test.bonus : 0);
  return Math.round(Math.max(minimum, Math.min(maximum, brut)));
}

export function teste(p: Partie): Suite {
  const effets = effetsReels(REGLAGES.livraison.test.cout, p.etage, p.equipe);
  return { ...encaisse({ ...p, teste: true }, effets, 'Tester avant de livrer'), effets };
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
  const effets = effetsReels(reussie ? reussite : echec, p.etage, p.equipe);
  const avant: Partie = {
    ...p,
    teste: false,
    livraisons: p.livraisons + (reussie ? 1 : 0),
    prime: p.prime + (reussie ? REGLAGES.prime.livraison * p.etage : 0),
    phase: p.etage >= REGLAGES.etages ? 'finale' : 'recrutement',
  };
  return { ...encaisse(avant, effets, 'Une mise en prod ratée'), effets, reussie, tirage };
}

export function candidats(p: Partie, alea: Alea): IdPersonnage[] {
  const libres = RECRUES.map((r) => r.id).filter(
    (id) => p.disponibles.includes(id) && !p.equipe.includes(id),
  );
  return melange(libres, alea).slice(0, REGLAGES.recruesProposees);
}

/** Descend d'un étage : week-end, puis pouvoirs de l'équipe. Ces effets ne tuent jamais. */
export function descend(p: Partie, choisie: IdPersonnage | undefined, alea: Alea): Suite {
  const etage = p.etage + 1;
  const equipe = choisie ? [...p.equipe, choisie] : p.equipe;
  const effets = somme(REGLAGES.repos, ...equipe.map((id) => recrue(id).parEtage ?? {}));
  const appliquees = applique(p.jauges, effets);
  const jauges: Jauges = {
    equipe: Math.max(1, appliquees.equipe),
    code: Math.max(1, appliquees.code),
    direction: Math.max(1, appliquees.direction),
  };
  const pioche = composeEtage(etage, equipe, p.vues, p.premiereFois, alea);
  return { partie: { ...p, phase: 'cartes', etage, equipe, jauges, pioche, rang: 0 }, effets };
}
