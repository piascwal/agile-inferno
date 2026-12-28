export type Action = 'gauche' | 'droite' | 'suite' | 'pause';

export interface Commande {
  readonly action: Action;
  readonly nom: string;
  readonly touches: readonly string[];
  readonly touchesAffichees: string;
  readonly geste: string;
}

/** Source unique : les entrées clavier et le menu Commandes lisent cette liste. */
export const COMMANDES: readonly Commande[] = [
  {
    action: 'gauche',
    nom: 'Choix de gauche',
    touches: ['ArrowLeft', 'q', 'a'],
    touchesAffichees: '←',
    geste: 'Glisser à gauche',
  },
  {
    action: 'droite',
    nom: 'Choix de droite',
    touches: ['ArrowRight', 'd'],
    touchesAffichees: '→',
    geste: 'Glisser à droite',
  },
  {
    action: 'suite',
    nom: 'Passer',
    touches: [' ', 'Enter', 'ArrowDown'],
    touchesAffichees: 'Espace',
    geste: 'Toucher',
  },
  {
    action: 'pause',
    nom: 'Pause',
    touches: ['Escape', 'p'],
    touchesAffichees: 'Échap',
    geste: 'Bouton pause',
  },
];

export function actionPour(touche: string): Action | undefined {
  const t = touche.length === 1 ? touche.toLowerCase() : touche;
  return COMMANDES.find((c) => c.touches.includes(t))?.action;
}
