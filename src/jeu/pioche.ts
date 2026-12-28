import { melange, type Alea } from '../moteur/hasard';
import type { IdPersonnage } from './apparences';
import { CARTES_EQUIPE, CARTES_PAR_ETAGE, COMMUNES, carteParId } from './cartes';
import { REGLAGES } from './reglages';

/** La toute première descente commence toujours par ces cartes, qui posent le décor. */
const PREMIERS_PAS = ['bienvenue', 'badge', 'passation', 'estimation', 'daily'] as const;

/** Compose le paquet d'un étage : son thème d'abord, puis l'équipe et le quotidien. */
export function composeEtage(
  numero: number,
  equipe: readonly IdPersonnage[],
  vues: readonly string[],
  premiereFois: boolean,
  alea: Alea,
): string[] {
  if (premiereFois && numero === 1) return [...PREMIERS_PAS];
  const neuve = (id: string): boolean => !vues.includes(id);
  const theme = melange(CARTES_PAR_ETAGE[numero - 1] ?? [], alea)
    .map((c) => c.id)
    .slice(0, REGLAGES.cartesDuTheme);
  const deLequipe = melange(CARTES_EQUIPE, alea)
    .filter((c) => c.recrue && equipe.includes(c.recrue) && neuve(c.id))
    .map((c) => c.id)
    .slice(0, 1);
  const quotidien = melange(COMMUNES, alea)
    .map((c) => c.id)
    .filter(neuve);
  const complement = [...deLequipe, ...quotidien].slice(0, REGLAGES.cartesParEtage - theme.length);
  return espaceLesVoix(melange([...theme, ...complement], alea));
}

/** Évite d'entendre deux fois de suite le même personnage. */
export function espaceLesVoix(ids: readonly string[]): string[] {
  const reste = [...ids];
  const ordre: string[] = [];
  while (reste.length > 0) {
    const precedent = ordre.at(-1);
    const voix = precedent ? carteParId(precedent).qui : undefined;
    const i = reste.findIndex((id) => carteParId(id).qui !== voix);
    ordre.push(...reste.splice(Math.max(0, i), 1));
  }
  return ordre;
}
