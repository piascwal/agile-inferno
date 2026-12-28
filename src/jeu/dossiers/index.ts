import type { Attitude, Dossier } from '../types';
import { APPELS } from './appels';
import { DESIGNATIONS } from './designations';
import { LIMBES } from './etage-1';
import { LUXURE } from './etage-2';
import { GOURMANDISE } from './etage-3';
import { AVARICE } from './etage-4';
import { COLERE } from './etage-5';
import { HERESIE } from './etage-6';
import { VIOLENCE } from './etage-7';
import { FRAUDE } from './etage-8';
import { TRAHISON } from './etage-9';
import { FINALE } from './finale';
import { RUMEUR, aveu, liste } from './feuilleton';

export { APPELS, DESIGNATIONS, FINALE };

export const DOSSIERS_PAR_ETAGE: readonly (readonly Dossier[])[] = [
  LIMBES,
  LUXURE,
  GOURMANDISE,
  AVARICE,
  COLERE,
  HERESIE,
  VIOLENCE,
  FRAUDE,
  TRAHISON,
];

/** Étage où tombe chaque épisode du plan social. */
export const FEUILLETON: Readonly<Record<number, string>> = {
  3: 'plan-1',
  5: 'plan-2',
  7: 'plan-3',
};

const FIXES = new Map(
  [...DOSSIERS_PAR_ETAGE.flat(), ...DESIGNATIONS, ...APPELS, RUMEUR, FINALE].map((d) => [d.id, d]),
);

export function dossierParId(id: string, attitude: Attitude): Dossier {
  if (id === 'plan-2') return aveu(attitude);
  if (id === 'plan-3') return liste(attitude);
  const trouve = FIXES.get(id);
  if (!trouve) throw new Error(`Dossier inconnu : ${id}`);
  return trouve;
}

export const TOUS_LES_DOSSIERS: readonly Dossier[] = [
  ...FIXES.values(),
  ...(['nie', 'enquete', 'laisse'] as const).map(aveu),
  ...(['nie', 'prepare'] as const).map(liste),
];
