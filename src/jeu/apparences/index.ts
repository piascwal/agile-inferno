import { DIRECTION } from './direction';
import { EQUIPE } from './equipe';

export const APPARENCES = { ...DIRECTION, ...EQUIPE } as const;

export type IdPersonnage = keyof typeof APPARENCES;
