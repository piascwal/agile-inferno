import { ecris, lis } from '../moteur/stockage';
import type { Partie } from './etat';
import { REGLAGES } from './reglages';

/** À changer quand la forme d'une partie change : les anciennes sont alors oubliées. */
const CLE = 'agile-inferno-10-partie';

interface Sauvegarde {
  readonly partie?: Partie;
}

/** La partie est gardée au début de chaque étage. */
export const garde = (partie: Partie): void => ecris(CLE, { partie });
export const oublie = (): void => ecris(CLE, {});

export function reprend(): Partie | undefined {
  const { partie } = lis<Sauvegarde>(CLE, {});
  return partie && partie.etage > 1 && partie.etage <= REGLAGES.etages ? partie : undefined;
}
