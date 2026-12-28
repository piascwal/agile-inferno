import { subis } from './consequences';
import { dossierParId } from './dossiers';
import type { Evenement, MessageRecu, Partie, Prevu, Suite } from './etat';
import { SILENCES, messageParId } from './messages';
import { pire, type Resultat } from './partie';
import { REGLAGES } from './reglages';
import { habille, habilleChoix } from './textes';
import type { Choix, Dossier } from './types';

export const enAttente = (p: Partie): MessageRecu[] => p.chlack.filter((m) => m.etat === 'attente');

export const texteDe = (m: MessageRecu): string => habille(messageParId(m.id).texte, m.cible);

export const reponsesDe = (m: MessageRecu): Choix[] =>
  messageParId(m.id).choix.map((c) => habilleChoix(c, m.cible));

function recois(p: Partie, m: Prevu): { partie: Partie; evenement: Evenement } {
  if (m.genre === 'appel') {
    const appel = { id: m.id, reste: REGLAGES.temps.appel };
    return { partie: { ...p, appel }, evenement: { type: 'appel' } };
  }
  const { message, messageParEtage } = REGLAGES.temps;
  const duree = message + messageParEtage * (p.etage - 1);
  const modele = messageParId(m.id);
  const recu: MessageRecu = {
    cle: p.chlack.length,
    id: m.id,
    de: m.de ?? (modele.de === 'collegue' ? 'kevin' : modele.de),
    ...(m.cible && { cible: m.cible }),
    etage: p.etage,
    duree,
    reste: duree,
    etat: 'attente',
  };
  return {
    partie: { ...p, chlack: [...p.chlack, recu] },
    evenement: { type: 'message', cle: recu.cle },
  };
}

const remplace = (p: Partie, m: MessageRecu): Partie => ({
  ...p,
  chlack: p.chlack.map((x) => (x.cle === m.cle ? m : x)),
});

function tranche(p: Partie, m: MessageRecu, indice: number, silence?: string): Suite {
  const choix = reponsesDe(m)[indice];
  if (!choix) throw new Error(`Réponse inconnue : ${indice}`);
  const suivi: MessageRecu = silence
    ? { ...m, etat: 'ignore', reste: 0, retour: silence }
    : { ...m, etat: 'repondu', reponse: choix.texte, retour: choix.resultat };
  const avant: Partie = {
    ...remplace(p, suivi),
    decisions: p.decisions + (silence ? 0 : 1),
    ignores: p.ignores + (silence ? 1 : 0),
    prime: p.prime + (silence ? 0 : REGLAGES.prime.decision * p.etage),
  };
  return subis(avant, choix, silence ? 'Un message laissé sans réponse' : choix.texte, m.cible);
}

export function repondMessage(p: Partie, cle: number, indice: number): Suite {
  const m = enAttente(p).find((x) => x.cle === cle);
  return m ? tranche(p, m, indice) : { partie: p, effets: {}, evenements: [] };
}

/** Le silence est une réponse : la pire des deux. */
function ignore(p: Partie, m: MessageRecu): Suite {
  const silence = SILENCES[m.cle % SILENCES.length] ?? '';
  const suite = tranche(p, m, pire(reponsesDe(m)), silence);
  return { ...suite, evenements: [{ type: 'ignore', cle: m.cle }, ...suite.evenements] };
}

/** Enchaîne plusieurs conséquences en s'arrêtant si la partie se termine. */
function enchaine<T>(p: Partie, liste: readonly T[], agit: (p: Partie, x: T) => Suite): Suite {
  let suite: Suite = { partie: p, effets: {}, evenements: [] };
  for (const x of liste) {
    if (suite.partie.phase === 'fini') break;
    const s = agit(suite.partie, x);
    suite = {
      partie: s.partie,
      effets: s.effets,
      evenements: [...suite.evenements, ...s.evenements],
    };
  }
  return suite;
}

/** Fait passer `secondes` pour Chlack : des messages arrivent, d'autres expirent. */
export function passeLeTemps(p: Partie, secondes: number): Suite {
  const ouverts = (m: Prevu): boolean => m.rang <= p.rang;
  const prevus = p.prevus.map((m) => (ouverts(m) ? { ...m, dans: m.dans - secondes } : m));
  const chlack = p.chlack.map((m) =>
    m.etat === 'attente' ? { ...m, reste: m.reste - secondes } : m,
  );
  const expires = chlack.filter((m) => m.etat === 'attente' && m.reste <= 0);
  const suite = enchaine({ ...p, prevus, chlack }, expires, ignore);
  if (suite.partie.phase === 'fini') return suite;

  const evenements = [...suite.evenements];
  let { partie } = suite;
  for (const m of partie.prevus.filter((x) => ouverts(x) && x.dans <= 0)) {
    const plein =
      m.genre === 'appel' ? partie.appel : enAttente(partie).length >= REGLAGES.messagesEnAttente;
    if (plein || (m.genre === 'appel' && partie.repondu)) continue;
    const { partie: suivante, evenement } = recois(partie, m);
    partie = { ...suivante, prevus: suivante.prevus.filter((x) => x !== m) };
    evenements.push(evenement);
  }
  return { ...suite, partie, evenements };
}

/** Partir sans répondre : tout le monde a attendu pour rien. */
export function quitte(p: Partie): Suite {
  const suite = enchaine(p, enAttente(p), ignore);
  if (suite.partie.phase === 'fini') return suite;
  return { ...suite, partie: { ...suite.partie, phase: 'livraison', prevus: [] } };
}

export function appelCourant(p: Partie): Dossier {
  if (!p.appel) throw new Error('Personne au bout du fil');
  return dossierParId(p.appel.id, p.attitude);
}

/** Sans indice : le téléphone a sonné dans le vide. */
export function decroche(p: Partie, indice?: number): Resultat {
  const { choix } = appelCourant(p);
  const reponse = choix[indice ?? pire(choix)];
  if (!reponse) throw new Error(`Réponse inconnue : ${indice}`);
  const { appel: _, ...sans } = p;
  const suite = subis({ ...sans, decisions: p.decisions + 1 }, reponse, reponse.texte, undefined);
  return { ...suite, texte: reponse.resultat, reponse: { choix: reponse } };
}
