import type { Carte } from '../types';
import { COMMUNES } from './communes';
import { CARTES_EQUIPE } from './equipe';
import { GOURMANDISE, LIMBES, LUXURE } from './etages-1-3';
import { AVARICE, COLERE, HERESIE } from './etages-4-6';
import { FINALE, FRAUDE, TRAHISON, VIOLENCE } from './etages-7-9';
import { SUITES } from './suites';

export { COMMUNES, CARTES_EQUIPE, FINALE, SUITES };

export const CARTES_PAR_ETAGE: readonly (readonly Carte[])[] = [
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

export const TOUTES_LES_CARTES: readonly Carte[] = [
  ...CARTES_PAR_ETAGE.flat(),
  ...COMMUNES,
  ...CARTES_EQUIPE,
  ...SUITES,
  FINALE,
];

const PAR_ID = new Map(TOUTES_LES_CARTES.map((c) => [c.id, c]));

export function carteParId(id: string): Carte {
  const trouvee = PAR_ID.get(id);
  if (!trouvee) throw new Error(`Carte inconnue : ${id}`);
  return trouvee;
}
