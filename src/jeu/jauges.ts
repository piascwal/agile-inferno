import { REGLAGES } from './reglages';
import { recrue } from './recrues';
import { JAUGES, type Effets, type Jauge, type Jauges } from './types';
import type { IdPersonnage } from './apparences';

/** Pertes alourdies par la profondeur, puis amorties par les recrues. Les gains ne bougent pas. */
export function effetsReels(
  effets: Effets,
  etage: number,
  equipe: readonly IdPersonnage[],
): Effets {
  const reels: Partial<Record<Jauge, number>> = {};
  for (const j of JAUGES) {
    const v = effets[j] ?? 0;
    if (v === 0) continue;
    if (v > 0) {
      reels[j] = v;
      continue;
    }
    const amorti = equipe.reduce((m, id) => m * (recrue(id).pertes?.[j] ?? 1), 1);
    const profondeur = 1 + REGLAGES.durcissement * (etage - 1);
    reels[j] = Math.round(v * REGLAGES.severite * profondeur * amorti);
  }
  return reels;
}

export function applique(jauges: Jauges, effets: Effets): Jauges {
  const borne = (j: Jauge): number =>
    Math.max(0, Math.min(REGLAGES.maximum, jauges[j] + (effets[j] ?? 0)));
  return { equipe: borne('equipe'), code: borne('code'), direction: borne('direction') };
}

export function somme(...liste: readonly Effets[]): Effets {
  const total: Partial<Record<Jauge, number>> = {};
  for (const e of liste) for (const j of JAUGES) total[j] = (total[j] ?? 0) + (e[j] ?? 0);
  return total;
}

export function jaugeVide(jauges: Jauges): Jauge | undefined {
  return JAUGES.find((j) => jauges[j] <= 0);
}
