import type { IdPersonnage } from '../src/jeu/apparences';
import {
  decroche,
  appelCourant,
  enAttente,
  passeLeTemps,
  quitte,
  repondMessage,
  reponsesDe,
} from '../src/jeu/chlack';
import { ids } from '../src/jeu/consequences';
import { humeur } from '../src/jeu/equipe';
import type { Partie } from '../src/jeu/etat';
import { agit, gestesPossibles } from '../src/jeu/gestes';
import { applique, effetsReels } from '../src/jeu/jauges';
import { avance, commence, repond, reponses, type Reponse } from '../src/jeu/partie';
import { RECRUES, RECRUES_DE_DEPART } from '../src/jeu/recrues';
import { candidats, chancesDeLivraison, descend, livre, nuitBlanche } from '../src/jeu/soir';
import type { Choix } from '../src/jeu/types';
import { creeAlea, type Alea } from '../src/moteur/hasard';

export interface Joueur {
  /** Part des décisions prises en regardant les jauges. */
  readonly attention: number;
  /** Secondes pour lire et trancher un dossier. */
  readonly lenteur: number;
  readonly gere: boolean;
}

export const HASARDEUX: Joueur = { attention: 0, lenteur: 22, gere: false };
export const NORMAL: Joueur = { attention: 0.75, lenteur: 26, gere: true };
export const EXPERT: Joueur = { attention: 1, lenteur: 18, gere: true };

const TENSION = { calme: 0, tendu: 9, bout: 22 } as const;

function valeur(p: Partie, choix: Choix, qui?: IdPersonnage): number {
  const j = applique(p.jauges, effetsReels(choix.effets, p.etage, ids(p)));
  const c = p.equipe.find((e) => e.id === qui);
  const risque = c ? TENSION[humeur(c)] : 0;
  const nerfs = (choix.nerfs ?? 0) / 12 + (choix.tous ?? 0) / 3;
  return (
    Math.min(j.equipe, j.code, j.direction) +
    (j.equipe + j.code + j.direction) / 25 -
    nerfs -
    risque
  );
}

function choisit(p: Partie, liste: readonly Reponse[], joueur: Joueur, alea: Alea): number {
  if (alea() >= joueur.attention) return Math.floor(alea() * liste.length);
  const notes = liste.map((r) => valeur(p, r.choix, r.qui));
  return notes.indexOf(Math.max(...notes));
}

/** Quelques gestes de bon sens : calmer les plus tendus, dénoncer quand la direction menace. */
function gere(p: Partie): Partie {
  let suivante = p;
  while (suivante.gestes > 0 && suivante.phase !== 'fini') {
    const tendus = [...suivante.equipe].filter((c) => !c.absent).sort((a, b) => b.nerfs - a.nerfs);
    const pire = tendus[0];
    if (!pire) break;
    const { direction, equipe } = suivante.jauges;
    const victime = tendus.at(-1);
    if (
      direction < 28 &&
      equipe > 40 &&
      victime &&
      gestesPossibles(suivante, victime.id).includes('denonce')
    ) {
      suivante = agit(suivante, 'denonce', victime.id).partie;
    } else if (pire.nerfs > 35 && gestesPossibles(suivante, pire.id).includes('cafe')) {
      suivante = agit(suivante, 'cafe', pire.id).partie;
    } else break;
  }
  return suivante;
}

function repondAuxAutres(depart: Partie, joueur: Joueur, alea: Alea): Partie {
  let p = depart;
  if (p.appel) {
    const liste = appelCourant(p).choix.map((choix) => ({ choix }));
    p = decroche(p, choisit(p, liste, joueur, alea)).partie;
  }
  for (const m of enAttente(p)) {
    if (p.phase === 'fini') break;
    // Un message sur huit passe à la trappe.
    if (alea() < 0.12) continue;
    const liste = reponsesDe(m).map((choix) => ({ choix }));
    p = repondMessage(p, m.cle, choisit(p, liste, joueur, alea)).partie;
  }
  return p;
}

function journee(depart: Partie, joueur: Joueur, alea: Alea): Partie {
  let p = depart;
  while (p.phase === 'journee') {
    p = passeLeTemps(p, joueur.lenteur).partie;
    if (p.phase === 'fini') return p;
    p = repondAuxAutres(p, joueur, alea);
    if (p.phase === 'fini') return p;
    if (joueur.gere) p = gere(p);
    if (p.phase === 'fini') return p;
    p = repond(p, choisit(p, reponses(p), joueur, alea), alea).partie;
    if (p.phase !== 'fini') p = avance(p);
  }
  if (p.phase === 'depart') p = quitte(repondAuxAutres(p, joueur, alea)).partie;
  return p;
}

export function joue(
  joueur: Joueur,
  graine: number,
  disponibles: readonly IdPersonnage[] = RECRUES.slice(0, RECRUES_DE_DEPART).map((r) => r.id),
): Partie {
  const alea = creeAlea(graine);
  let p = commence({ disponibles }, alea);
  while (p.phase !== 'fini') {
    if (p.phase === 'livraison') {
      const calme = p.equipe.every((c) => c.nerfs < 70);
      if (joueur.gere && calme && chancesDeLivraison(p) < 75) p = nuitBlanche(p, 0.9).partie;
      if (p.phase !== 'fini') p = livre(p, alea).partie;
    } else if (p.phase === 'recrutement') p = descend(p, candidats(p, alea)[0], alea).partie;
    else if (p.phase === 'finale') p = repond(p, 1, alea).partie;
    else p = journee(p, joueur, alea);
  }
  return p;
}
