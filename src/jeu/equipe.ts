import { melange, type Alea } from '../moteur/hasard';
import type { IdPersonnage } from './apparences';
import { REGLAGES } from './reglages';
import { recrue } from './recrues';

/** Un membre de l'équipe, avec ses nerfs. */
export interface Coequipier {
  readonly id: IdPersonnage;
  /** Tension de 0 à 100. À 100, burn-out. */
  readonly nerfs: number;
  readonly rancune: boolean;
  /** En congé aujourd'hui. */
  readonly absent: boolean;
}

export type Humeur = 'calme' | 'tendu' | 'bout';

/** Ni nerfs ni état d'âme : on ne peut ni les dénoncer ni les envoyer au front. */
const INSENSIBLES: readonly IdPersonnage[] = ['machine', 'ia', 'dimitri'];

export const sensible = (id: IdPersonnage): boolean => !INSENSIBLES.includes(id);

export function humeur(c: Coequipier): Humeur {
  if (c.rancune || c.nerfs >= REGLAGES.nerfs.bout) return 'bout';
  return c.nerfs >= REGLAGES.nerfs.tendu ? 'tendu' : 'calme';
}

export function embauche(id: IdPersonnage, alea: Alea): Coequipier {
  const { depart, ecart } = REGLAGES.nerfs;
  const nerfs = sensible(id) ? Math.round(depart + alea() * ecart) : 0;
  return { id, nerfs, rancune: false, absent: false };
}

/** Kévin est toujours là. Les autres sont tirés au sort, en majorité des humains. */
export function premiereEquipe(disponibles: readonly IdPersonnage[], alea: Alea): Coequipier[] {
  const autres = melange(
    disponibles.filter((id) => sensible(id) && !recrue(id).fusible),
    alea,
  );
  const stagiaire = disponibles.filter((id) => recrue(id).fusible);
  return [...stagiaire, ...autres]
    .slice(0, REGLAGES.equipeDeDepart)
    .map((id) => embauche(id, alea));
}

/** Les collègues présents que l'on peut désigner, dénoncer ou plaindre. */
export function presents(equipe: readonly Coequipier[]): Coequipier[] {
  return equipe.filter((c) => sensible(c.id) && !c.absent);
}

export function secoue(
  equipe: readonly Coequipier[],
  ecart: number,
  cible?: IdPersonnage,
): Coequipier[] {
  return equipe.map((c) => {
    if (!sensible(c.id) || (cible && c.id !== cible)) return c;
    return { ...c, nerfs: Math.max(0, Math.min(100, c.nerfs + ecart)) };
  });
}

export function modifie(
  equipe: readonly Coequipier[],
  id: IdPersonnage,
  changement: Partial<Omit<Coequipier, 'id'>>,
): Coequipier[] {
  return equipe.map((c) => (c.id === id ? { ...c, ...changement } : c));
}
