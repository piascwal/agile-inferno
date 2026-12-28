import type { IdPersonnage } from './apparences';
import { modifie, secoue, sensible } from './equipe';
import type { Evenement, Partie, Suite } from './etat';
import { finDeDefaite } from './fins';
import { applique, effetsReels, jaugeVide, somme } from './jauges';
import { recrue } from './recrues';
import { REGLAGES } from './reglages';
import { JAUGES, type Choix, type Effets } from './types';

export const ids = (p: Partie): IdPersonnage[] =>
  p.equipe.filter((c) => !c.absent).map((c) => c.id);

/** Retire quelqu'un de l'équipe, et ses messages prévus avec. */
export function retire(p: Partie, qui: IdPersonnage): Partie {
  return {
    ...p,
    equipe: p.equipe.filter((c) => c.id !== qui),
    partis: [...p.partis, qui],
    prevus: p.prevus.filter((m) => m.de !== qui && m.cible !== qui),
    vengeances: p.vengeances.filter((id) => id !== qui),
  };
}

function burnouts(p: Partie): { partie: Partie; effets: Effets; evenements: Evenement[] } {
  const partants = p.equipe.filter((c) => c.nerfs >= 100 && sensible(c.id)).map((c) => c.id);
  const partie = partants.reduce(retire, p);
  const pertes = partants.map(() => effetsReels(REGLAGES.nerfs.burnout, p.etage, ids(partie)));
  return {
    partie,
    effets: somme(...pertes),
    evenements: partants.map((qui) => ({ type: 'burnout', qui })),
  };
}

/** Applique des effets déjà pesés. Une jauge vide coûte le stagiaire, ou la partie. */
export function encaisse(p: Partie, effets: Effets, cause: string): Suite {
  const jauges = applique(p.jauges, effets);
  const vide = jaugeVide(jauges);
  if (!vide) return { partie: { ...p, jauges }, effets, evenements: [] };
  const fusible = p.equipe.find((c) => recrue(c.id).fusible)?.id;
  if (fusible) {
    const sauvees = { ...jauges };
    for (const j of JAUGES) if (sauvees[j] <= 0) sauvees[j] = REGLAGES.sursis;
    return {
      partie: { ...retire(p, fusible), jauges: sauvees },
      effets,
      evenements: [{ type: 'fusible', qui: fusible }],
    };
  }
  const fin = finDeDefaite(vide, p.etage);
  return {
    partie: { ...p, jauges, phase: 'fini', fin, coupDeGrace: { jauge: vide, cause } },
    effets,
    evenements: [],
  };
}

type Consequence = Omit<Choix, 'texte' | 'resultat'>;

/** Tout ce qu'une décision déclenche, sur les jauges, les gens et la suite. */
export function subis(
  p: Partie,
  choix: Consequence,
  cause: string,
  cible: IdPersonnage | undefined,
): Suite {
  const evenements: Evenement[] = [];
  const directs = effetsReels(choix.effets, p.etage, ids(p));
  let equipe = p.equipe;
  if (choix.tous) equipe = secoue(equipe, choix.tous);
  if (choix.nerfs && cible) equipe = secoue(equipe, choix.nerfs, cible);
  if (choix.rancune && cible) equipe = modifie(equipe, cible, { rancune: true });
  // Un geste gentil efface la rancune.
  if ((choix.nerfs ?? 0) <= -30 && cible) equipe = modifie(equipe, cible, { rancune: false });
  let partie: Partie = {
    ...p,
    equipe,
    attitude: choix.attitude ?? p.attitude,
    suites: choix.suite ? [...p.suites, choix.suite] : p.suites,
  };
  if (choix.rancune && cible) partie = { ...partie, vengeances: [...p.vengeances, cible] };
  if (choix.depart && cible) {
    partie = retire(partie, cible);
    evenements.push({ type: 'depart', qui: cible });
  }
  const { fonction } = choix;
  if (fonction && !p.fonctions.includes(fonction)) {
    partie = { ...partie, fonctions: [...p.fonctions, fonction] };
    evenements.push({ type: 'fonction', id: fonction });
  }
  const craquages = burnouts(partie);
  const suite = encaisse(craquages.partie, somme(directs, craquages.effets), cause);
  return {
    ...suite,
    evenements: [...evenements, ...craquages.evenements, ...suite.evenements],
  };
}
