import { melange, type Alea } from '../moteur/hasard';
import type { IdPersonnage } from './apparences';
import { APPELS, DESIGNATIONS, DOSSIERS_PAR_ETAGE, FEUILLETON } from './dossiers';
import { humeur, presents, sensible } from './equipe';
import type { DossierPose, Partie, Prevu } from './etat';
import { DETRESSES, DIRECTION, PERSONNELS, RAGOTS, VENGEANCES } from './messages';
import { REGLAGES } from './reglages';
import type { Dossier, Message } from './types';

/** La toute première journée : des dossiers qui posent le décor. */
const PREMIERS_PAS = ['bienvenue', 'cle-api', 'qui-client', 'daily'] as const;

function pioche<T>(liste: readonly T[], alea: Alea): T | undefined {
  return liste[Math.floor(alea() * liste.length)];
}

const visable = (texte: string): boolean => texte.includes('{');

/** Quelqu'un à plaindre ou à viser, qui ne soit pas celui qui parle ni un nom cité dans le texte. */
function viseur(p: Partie, alea: Alea) {
  return (sauf: readonly (IdPersonnage | undefined)[]): IdPersonnage | undefined =>
    pioche(
      presents(p.equipe).filter((c) => !sauf.includes(c.id)),
      alea,
    )?.id;
}

function dossiersDuJour(p: Partie, alea: Alea): DossierPose[] {
  if (p.premiereFois && p.etage === 1) return PREMIERS_PAS.map((id) => ({ id }));
  const vise = viseur(p, alea);
  const pose = (d: Dossier): DossierPose | undefined => {
    if (!d.cible) return { id: d.id };
    const cible = vise([d.qui, 'kevin']);
    return cible && { id: d.id, cible };
  };
  const possible = (d: Dossier): boolean => !p.partis.includes(d.qui);
  const theme = melange(DOSSIERS_PAR_ETAGE[p.etage - 1] ?? [], alea)
    .filter((d) => possible(d) && d.id !== 'bienvenue')
    .map(pose)
    .filter((d) => d !== undefined)
    .slice(0, REGLAGES.dossiersDuTheme);
  // On commence toujours par « Bienvenue ».
  if (p.etage === 1) theme.splice(0, 1, { id: 'bienvenue' });
  const episode = FEUILLETON[p.etage];
  const qui = melange(DESIGNATIONS, alea).find((d) => possible(d) && !p.vus.includes(d.id));
  const special = episode ?? qui?.id;
  if (special) theme.splice(1 + Math.floor(alea() * 2), 0, { id: special });
  return theme;
}

function collegueQuiEcrit(
  p: Partie,
  vus: readonly string[],
  alea: Alea,
): Omit<Prevu, 'rang' | 'dans'> | undefined {
  const auBout = presents(p.equipe).filter((c) => humeur(c) === 'bout' && !c.rancune);
  const craque = pioche(auBout, alea);
  const detresse = pioche(
    DETRESSES.filter((m) => !vus.includes(m.id)),
    alea,
  );
  if (craque && detresse) {
    return { genre: 'message', id: detresse.id, de: craque.id, cible: craque.id };
  }
  const perso = melange(PERSONNELS, alea).find(
    (m) => !vus.includes(m.id) && p.equipe.some((c) => c.id === m.recrue && !c.absent),
  );
  const ragot = pioche(
    RAGOTS.filter((m) => !vus.includes(m.id)),
    alea,
  );
  if (perso?.recrue && (alea() < 0.6 || !ragot)) {
    const cible = sensible(perso.recrue) ? { cible: perso.recrue } : {};
    return { genre: 'message', id: perso.id, de: perso.recrue, ...cible };
  }
  if (!ragot) return undefined;
  const vise = viseur(p, alea);
  const de = vise([]);
  const cible = visable(ragot.texte) ? vise([de]) : undefined;
  if (!de || (visable(ragot.texte) && !cible)) return undefined;
  return { genre: 'message', id: ragot.id, de, ...(cible && { cible }) };
}

function chefQuiEcrit(
  p: Partie,
  vus: readonly string[],
  alea: Alea,
): Omit<Prevu, 'rang' | 'dans'> | undefined {
  const convient = (m: Message): boolean => !vus.includes(m.id);
  const m = pioche(DIRECTION.filter(convient), alea);
  if (!m || m.de === 'collegue') return undefined;
  if (!visable(m.texte)) return { genre: 'message', id: m.id, de: m.de };
  const cible = viseur(p, alea)([m.de]);
  return cible && { genre: 'message', id: m.id, de: m.de, cible };
}

/** Tout ce qui va sonner aujourd'hui, réparti sur la journée. */
function sonneries(p: Partie, dossiers: number, alea: Alea): Prevu[] {
  const { base, tousLesEtages } = REGLAGES.messagesParJour;
  const nombre = base + Math.floor(p.etage / tousLesEtages);
  const premierJour = p.premiereFois && p.etage === 1;
  const prevus: Prevu[] = [];
  const vus = [...p.vus];
  const ajoute = (m: Omit<Prevu, 'rang' | 'dans'> | undefined): void => {
    if (!m) return;
    vus.push(m.id);
    const premier = premierJour ? 1 : 0;
    const rang = premier + (prevus.length % Math.max(1, dossiers - premier));
    prevus.push({ ...m, rang, dans: 3 + Math.round(alea() * 9) });
  };
  for (const de of p.vengeances) {
    const v = pioche(
      VENGEANCES.filter((m) => !vus.includes(m.id)),
      alea,
    );
    if (v && alea() < REGLAGES.chanceVengeance)
      ajoute({ genre: 'message', id: v.id, de, cible: de });
  }
  for (let i = 0; i < nombre; i++) {
    const [un, deux] =
      i % 2 === 0 ? [chefQuiEcrit, collegueQuiEcrit] : [collegueQuiEcrit, chefQuiEcrit];
    ajoute(un(p, vus, alea) ?? deux(p, vus, alea));
  }
  const appel = pioche(
    APPELS.filter((a) => !p.vus.includes(a.id)),
    alea,
  );
  if (p.etage > 1 && appel && alea() < REGLAGES.chanceAppel) {
    const rang = 1 + Math.floor(alea() * (dossiers - 1));
    prevus.push({ genre: 'appel', id: appel.id, rang, dans: 4 });
  }
  return prevus;
}

/** Compose la journée : les dossiers sur le bureau et ce qui viendra les interrompre. */
export function composeJournee(p: Partie, alea: Alea): Partie {
  const agenda = dossiersDuJour(p, alea);
  const prevus = sonneries(p, agenda.length, alea);
  return {
    ...p,
    agenda,
    prevus,
    vengeances: [],
    vus: [...p.vus, ...agenda.map((d) => d.id), ...prevus.map((m) => m.id)],
  };
}
