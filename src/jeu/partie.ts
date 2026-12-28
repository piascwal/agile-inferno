import type { Alea } from '../moteur/hasard';
import type { IdPersonnage } from './apparences';
import { composeJournee } from './agenda';
import { ids, subis } from './consequences';
import { FINALE, dossierParId } from './dossiers';
import { humeur, premiereEquipe, presents } from './equipe';
import type { DossierPose, Partie, Suite } from './etat';
import { applique, effetsReels } from './jauges';
import { REGLAGES } from './reglages';
import { habille, habilleChoix } from './textes';
import type { Choix, Dossier, Effets, IdFin, Jauge } from './types';

export interface Depart {
  readonly disponibles: readonly IdPersonnage[];
  readonly premiereFois?: boolean;
  readonly cicatrice?: Jauge;
}

export function commence(depart: Depart, alea: Alea): Partie {
  const bonus: Effets = depart.cicatrice ? { [depart.cicatrice]: REGLAGES.cicatrice } : {};
  const vierge: Partie = {
    phase: 'journee',
    etage: 1,
    jauges: applique(REGLAGES.depart, bonus),
    equipe: premiereEquipe(depart.disponibles, alea),
    partis: [],
    agenda: [],
    rang: 0,
    repondu: false,
    prevus: [],
    suites: [],
    vengeances: [],
    chlack: [],
    vus: [],
    gestes: REGLAGES.gestesParJour,
    denonce: false,
    attitude: 'laisse',
    fonctions: [],
    prime: 0,
    decisions: 0,
    denonciations: 0,
    ignores: 0,
    livraisons: 0,
    premiereFois: depart.premiereFois ?? false,
    disponibles: depart.disponibles,
  };
  return ouvre(composeJournee(vierge, alea), 0);
}

/** Une réponse possible au dossier ouvert : une phrase, ou un visage. */
export interface Reponse {
  readonly choix: Choix;
  readonly qui?: IdPersonnage;
}

function delai(p: Partie, rang: number): number | undefined {
  const { dossier, dossierParEtage, premiersPas } = REGLAGES.temps;
  if (p.premiereFois && p.etage === 1) return rang === 0 ? undefined : premiersPas;
  return dossier + dossierParEtage * (p.etage - 1);
}

const jouable = (p: Partie, pose: DossierPose): boolean => {
  if (pose.cible) return presents(p.equipe).some((c) => c.id === pose.cible);
  const { designation } = dossierParId(pose.id, p.attitude);
  return !designation || presents(p.equipe).length > 0;
};

/** Ouvre le prochain dossier encore d'actualité, ou finit la journée. */
export function ouvre(p: Partie, depuis: number): Partie {
  let rang = depuis;
  for (;;) {
    const pose = p.agenda[rang];
    if (!pose || jouable(p, pose)) break;
    rang++;
  }
  const { reste: _, duree: __, ...sans } = p;
  const suites = p.suites.map((s) => ({ ...s, dans: s.dans - 1 }));
  if (rang >= p.agenda.length) {
    return { ...sans, suites, rang, repondu: false, phase: 'depart' };
  }
  const dues = suites.filter((s) => s.dans <= 0);
  const duree = delai(p, rang);
  return {
    ...sans,
    rang,
    repondu: false,
    suites: suites.filter((s) => s.dans > 0),
    prevus: [
      ...p.prevus,
      ...dues.map((s) => ({ genre: 'message' as const, id: s.id, rang, dans: 3 })),
    ],
    ...(duree && { reste: duree, duree }),
  };
}

export function dossierCourant(p: Partie): Dossier {
  if (p.phase === 'finale') return FINALE;
  const pose = p.agenda[p.rang];
  if (!pose) throw new Error('Plus de dossier aujourd’hui');
  const dossier = dossierParId(pose.id, p.attitude);
  return {
    ...dossier,
    titre: habille(dossier.titre, pose.cible),
    texte: habille(dossier.texte, pose.cible),
    choix: dossier.choix.map((c) => habilleChoix(c, pose.cible)),
  };
}

export function reponses(p: Partie): Reponse[] {
  const dossier = dossierCourant(p);
  const { designation } = dossier;
  const phrases = dossier.choix.map((choix) => ({ choix }));
  if (!designation) return phrases;
  const visages = presents(p.equipe).map((c) => ({
    qui: c.id,
    choix: habilleChoix({ texte: `${designation.verbe} {cible}`, ...designation.bon }, c.id),
  }));
  return [...visages, ...phrases];
}

/** Ce que les boutons annoncent : les effets une fois pesés par l'étage et l'équipe. */
export const effetsAffiches = (p: Partie, choix: Choix): Effets =>
  effetsReels(choix.effets, p.etage, ids(p));

/** Calme, on tient. À bout ou rancunier, on craque. Entre les deux, pile ou face. */
function tientLeCoup(p: Partie, qui: IdPersonnage, alea: Alea): boolean {
  const c = p.equipe.find((e) => e.id === qui);
  if (!c) return false;
  const etat = humeur(c);
  return etat === 'calme' || (etat === 'tendu' && alea() < 0.5);
}

export interface Resultat extends Suite {
  readonly texte: string;
  readonly reponse: Reponse;
}

function conclut(p: Partie, reponse: Reponse): Resultat {
  const ensemble = reponse.choix.fin === 'escalier' && p.jauges.equipe >= REGLAGES.seuilMutinerie;
  const fin: IdFin = ensemble ? 'mutinerie' : (reponse.choix.fin ?? 'trone');
  const partie: Partie = { ...p, phase: 'fini', fin };
  return { partie, effets: {}, evenements: [], texte: '', reponse };
}

export function repond(p: Partie, indice: number, alea: Alea): Resultat {
  const reponse = reponses(p)[indice];
  if (!reponse) throw new Error(`Réponse inconnue : ${indice}`);
  if (p.phase === 'finale') return conclut(p, reponse);
  const { designation } = dossierCourant(p);
  const cible = reponse.qui ?? p.agenda[p.rang]?.cible;
  let { choix } = reponse;
  if (reponse.qui && designation?.mauvais && !tientLeCoup(p, reponse.qui, alea)) {
    choix = habilleChoix({ texte: choix.texte, ...designation.mauvais }, reponse.qui);
  }
  const avant: Partie = {
    ...p,
    repondu: true,
    decisions: p.decisions + 1,
    prime: p.prime + REGLAGES.prime.decision * p.etage,
  };
  return { ...subis(avant, choix, choix.texte, cible), texte: choix.resultat, reponse };
}

const poids = (e: Effets): number => (e.equipe ?? 0) + (e.code ?? 0) + (e.direction ?? 0);

/** La pire réponse : celle qui tombe quand tu ne dis rien. */
export function pire(choix: readonly Choix[]): number {
  let retenu = 0;
  choix.forEach((c, i) => {
    if (poids(c.effets) < poids(choix[retenu]?.effets ?? {})) retenu = i;
  });
  return retenu;
}

/** Temps écoulé : quelqu'un décide à ta place, et mal. */
export function laisseFiler(p: Partie, alea: Alea): Resultat {
  return repond(p, pire(reponses(p).map((r) => r.choix)), alea);
}

export const avance = (p: Partie): Partie => ouvre(p, p.rang + 1);
