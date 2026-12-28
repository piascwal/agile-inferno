export type Action = 'choix' | 'precedent' | 'suivant' | 'suite' | 'pause';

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
    action: 'choix',
    nom: 'Répondre',
    touches: ['1', '2', '3', '4', '5', '6', '7'],
    touchesAffichees: '1 à 7',
    geste: 'Toucher la réponse',
  },
  {
    action: 'precedent',
    nom: 'Onglet précédent',
    touches: ['ArrowLeft'],
    touchesAffichees: '←',
    geste: 'Onglets du bas',
  },
  {
    action: 'suivant',
    nom: 'Onglet suivant',
    touches: ['ArrowRight'],
    touchesAffichees: '→',
    geste: 'Onglets du bas',
  },
  {
    action: 'suite',
    nom: 'Continuer',
    touches: [' ', 'Enter', 'ArrowDown'],
    touchesAffichees: 'Espace',
    geste: 'Bouton rouge',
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
