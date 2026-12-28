import type { IdPersonnage } from './apparences';
import type { Recrue } from './types';

/** Dans l'ordre de déblocage : les premières sont disponibles dès la première partie. */
export const RECRUES: readonly Recrue[] = [
  {
    id: 'kevin',
    phrase: '« C’est un honneur, chef ! »',
    pouvoir: 'Viré à ta place, une fois',
    fusible: true,
  },
  {
    id: 'karim',
    phrase: '« Dormir, c’est un single point of failure. »',
    pouvoir: 'Mises en prod plus sûres',
    livraison: 15,
  },
  {
    id: 'jeanMi',
    phrase: '« J’ai connu le bug de l’an 2000. Il était bien. »',
    pouvoir: 'Répare le code à chaque étage',
    parEtage: { code: 7 },
  },
  {
    id: 'theo',
    phrase: '« Ton code, c’est une blague ? »',
    pouvoir: 'Impressionne en haut, écrase en bas',
    parEtage: { direction: 11, equipe: -5 },
  },
  {
    id: 'machine',
    phrase: '« Bzzz. Court ou long ? »',
    pouvoir: 'Remonte l’équipe à chaque étage',
    parEtage: { equipe: 7 },
  },
  {
    id: 'ingrid',
    phrase: '« Refusé. Il manque un espace. »',
    pouvoir: 'Le code s’abîme moins',
    pertes: { code: 0.65 },
  },
  {
    id: 'bastien',
    phrase: '« On se fait une rétro de la rétro ? »',
    pouvoir: 'La direction adore, l’équipe subit',
    parEtage: { direction: 10, equipe: -4 },
  },
  {
    id: 'nadege',
    phrase: '« Il est 17 h. »',
    pouvoir: 'L’équipe encaisse mieux',
    pertes: { equipe: 0.7 },
  },
  {
    id: 'priscillia',
    phrase: '« Oui ! C’était quoi, la question ? »',
    pouvoir: 'La direction t’en veut moins',
    pertes: { direction: 0.7 },
  },
  {
    id: 'fatou',
    phrase: '« Tout casse. Surtout ton code. »',
    pouvoir: 'Prod très sûre, chefs vexés',
    livraison: 22,
    parEtage: { direction: -3 },
  },
  {
    id: 'ia',
    phrase: '« Excellente question ! La réponse est non. Ou oui. »',
    pouvoir: 'Aide partout, plante en prod',
    livraison: -14,
    parEtage: { equipe: 4, code: 5, direction: 5 },
  },
  {
    id: 'chloe',
    phrase: '« 2 pixels. Tu ne vois pas ? Moi, je ne vois que ça. »',
    pouvoir: 'Code et chefs un peu plus heureux',
    parEtage: { code: 4, direction: 4 },
  },
  {
    id: 'dimitri',
    phrase: '« … »',
    pouvoir: 'Gros code, grosse facture',
    parEtage: { code: 13, direction: -5 },
  },
  {
    id: 'gauthier',
    phrase: '« J’ai tout réécrit. Tout. »',
    pouvoir: 'Code sublime, prod en feu',
    parEtage: { code: 16 },
    livraison: -16,
  },
];

export const RECRUES_DE_DEPART = 7;

export function recrue(id: IdPersonnage): Recrue {
  const trouvee = RECRUES.find((r) => r.id === id);
  if (!trouvee) throw new Error(`Recrue inconnue : ${id}`);
  return trouvee;
}
