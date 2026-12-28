import { ecris, lis } from '../moteur/stockage';
import type { IdPersonnage } from './apparences';
import { FINS } from './fins';
import type { Partie } from './partie';
import { RECRUES, RECRUES_DE_DEPART } from './recrues';
import type { IdFin, Jauge } from './types';

const CLE = 'agile-inferno-9';

export interface Progression {
  readonly parties: number;
  readonly meilleurEtage: number;
  readonly meilleurePrime: number;
  readonly recruesOuvertes: number;
  readonly fins: readonly IdFin[];
  readonly rencontres: readonly IdPersonnage[];
  readonly cicatrice?: Jauge;
}

export const VIERGE: Progression = {
  parties: 0,
  meilleurEtage: 0,
  meilleurePrime: 0,
  recruesOuvertes: RECRUES_DE_DEPART,
  fins: [],
  rencontres: [],
};

export interface Bilan {
  readonly progression: Progression;
  readonly record: boolean;
  readonly debloque?: IdPersonnage;
}

export function disponibles(p: Progression): IdPersonnage[] {
  return RECRUES.slice(0, p.recruesOuvertes).map((r) => r.id);
}

/** Chaque partie finie, même ratée, ouvre une recrue : perdre fait avancer. */
export function cloture(avant: Progression, partie: Partie): Bilan {
  const debloque = RECRUES[avant.recruesOuvertes]?.id;
  const fins =
    partie.fin && !avant.fins.includes(partie.fin) ? [...avant.fins, partie.fin] : avant.fins;
  const jauge = partie.coupDeGrace?.jauge;
  return {
    record: avant.parties > 0 && partie.prime > avant.meilleurePrime,
    ...(debloque && { debloque }),
    progression: {
      parties: avant.parties + 1,
      meilleurEtage: Math.max(avant.meilleurEtage, partie.etage),
      meilleurePrime: Math.max(avant.meilleurePrime, partie.prime),
      recruesOuvertes: Math.min(RECRUES.length, avant.recruesOuvertes + 1),
      fins,
      rencontres: avant.rencontres,
      ...(jauge && partie.fin && !FINS[partie.fin].victoire && { cicatrice: jauge }),
    },
  };
}

export function rencontre(p: Progression, qui: IdPersonnage): Progression {
  return p.rencontres.includes(qui) ? p : { ...p, rencontres: [...p.rencontres, qui] };
}

export const charge = (): Progression => lis(CLE, VIERGE);
export const sauve = (p: Progression): void => ecris(CLE, p);
