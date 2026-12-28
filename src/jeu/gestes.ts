import type { IdPersonnage } from './apparences';
import { subis } from './consequences';
import { modifie, sensible } from './equipe';
import type { Partie, Suite } from './etat';
import { REGLAGES } from './reglages';

export type Geste = keyof typeof REGLAGES.gestes;

/** Ce que tu peux faire à un collègue, là, tout de suite. */
export function gestesPossibles(p: Partie, id: IdPersonnage): Geste[] {
  const c = p.equipe.find((e) => e.id === id);
  if (!c || p.gestes <= 0 || p.phase === 'fini') return [];
  if (!sensible(id)) return ['vire'];
  if (c.absent) return [];
  return p.denonce ? ['cafe', 'conge', 'vire'] : ['cafe', 'conge', 'denonce', 'vire'];
}

export function agit(p: Partie, geste: Geste, id: IdPersonnage): Suite {
  if (!gestesPossibles(p, id).includes(geste)) return { partie: p, effets: {}, evenements: [] };
  const { nerfs, effets } = REGLAGES.gestes[geste];
  const avant: Partie = { ...p, gestes: p.gestes - 1 };
  switch (geste) {
    case 'cafe':
      return subis(avant, { effets, nerfs }, 'Un café', id);
    case 'conge':
      return subis(
        { ...avant, equipe: modifie(p.equipe, id, { absent: true, rancune: false }) },
        { effets, nerfs },
        'Un jour de congé accordé',
        id,
      );
    case 'denonce': {
      const { tous } = REGLAGES.gestes.denonce;
      const prime = p.prime + REGLAGES.prime.denonciation;
      return subis(
        { ...avant, denonce: true, denonciations: p.denonciations + 1, prime },
        { effets, nerfs: nerfs - tous, tous, rancune: true },
        'Dénoncer un collègue',
        id,
      );
    }
    case 'vire': {
      const { tous } = REGLAGES.gestes.vire;
      return subis(avant, { effets, tous, depart: true }, 'Virer un collègue', id);
    }
  }
}
