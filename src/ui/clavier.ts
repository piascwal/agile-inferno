import { actionPour, type Action } from '../jeu/commandes';

type Ecouteur = (action: Action) => boolean;

const pile: Ecouteur[] = [];

/** Le dernier écouteur inscrit est servi en premier ; il renvoie vrai s'il a consommé l'action. */
export function ecoute(ecouteur: Ecouteur): () => void {
  pile.push(ecouteur);
  return () => {
    const i = pile.indexOf(ecouteur);
    if (i >= 0) pile.splice(i, 1);
  };
}

export function oublieEcouteurs(): void {
  pile.length = 0;
}

export function brancheClavier(): void {
  addEventListener('keydown', (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
    const action = actionPour(e.key);
    if (!action) return;
    // Entrée et Espace gardent leur rôle normal sur un bouton qui a le focus.
    if (action === 'suite' && document.activeElement instanceof HTMLButtonElement) return;
    for (const ecouteur of [...pile].reverse()) {
      if (ecouteur(action)) {
        e.preventDefault();
        return;
      }
    }
  });
}
