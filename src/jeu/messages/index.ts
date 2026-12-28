import type { Message } from '../types';
import { DETRESSES, RAGOTS, VENGEANCES } from './collegues';
import { DIRECTION } from './direction';
import { PERSONNELS } from './recrues';
import { SUITES } from './suites';

export { DETRESSES, DIRECTION, PERSONNELS, RAGOTS, SUITES, VENGEANCES };

export const TOUS_LES_MESSAGES: readonly Message[] = [
  ...DIRECTION,
  ...RAGOTS,
  ...DETRESSES,
  ...VENGEANCES,
  ...PERSONNELS,
  ...SUITES,
];

const PAR_ID = new Map(TOUS_LES_MESSAGES.map((m) => [m.id, m]));

export function messageParId(id: string): Message {
  const trouve = PAR_ID.get(id);
  if (!trouve) throw new Error(`Message inconnu : ${id}`);
  return trouve;
}

/** Sans réponse de ta part, on décide à ta place. */
export const SILENCES: readonly string[] = [
  'Tu ne réponds pas ? Je prends ça pour un oui.',
  'Vu. Pas de réponse. J’ai décidé à ta place, c’est plus rapide.',
  'Ton silence est très clair. J’applique la pire option.',
  'Je vois que tu es « en ligne ». Tant pis, c’est fait.',
  'Pas de nouvelles, donc validé. Merci pour ta confiance.',
];
