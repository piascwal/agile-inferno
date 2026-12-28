import type { Etage } from './types';

const LISTE: readonly Omit<Etage, 'numero'>[] = [
  { cercle: 'Limbes', sprint: 'Onboarding', mot: 'Souris. Tout le monde ment.' },
  { cercle: 'Luxure', sprint: 'La maquette', mot: 'C’est beau. Ça ne marche pas.' },
  { cercle: 'Gourmandise', sprint: 'Le scope', mot: 'Encore une petite feature.' },
  { cercle: 'Avarice', sprint: 'Le budget', mot: 'Faites pareil, sans argent.' },
  { cercle: 'Colère', sprint: 'L’open space', mot: 'Parlez moins fort. Hurlez mieux.' },
  { cercle: 'Hérésie', sprint: 'La stack', mot: 'On réécrit tout. Encore.' },
  { cercle: 'Violence', sprint: 'La prod', mot: 'Vendredi, 17 h 58.' },
  { cercle: 'Fraude', sprint: 'Le reporting', mot: 'Le vert est une opinion.' },
  { cercle: 'Trahison', sprint: 'Le comité', mot: 'Ils sont tous là. Contre toi.' },
];

export const ETAGES: readonly Etage[] = LISTE.map((e, i) => ({ ...e, numero: i + 1 }));

export function etage(numero: number): Etage {
  const trouve = ETAGES[numero - 1];
  if (!trouve) throw new Error(`Étage inconnu : ${numero}`);
  return trouve;
}
