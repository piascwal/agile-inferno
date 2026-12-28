import type { Jauge } from '../jeu/types';

const svg = (corps: string): string =>
  `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true">${corps}</svg>`;

export const ICONES_JAUGE: Readonly<Record<Jauge, string>> = {
  equipe: svg(
    '<circle cx="8" cy="7.5" r="4"/><circle cx="17" cy="9" r="3.2"/><path d="M0.8 21c0-5 3-8 7.2-8s7.2 3 7.2 8zM16.6 21c0-3-.8-5.4-2.2-7.2.8-.4 1.700-.600 2.600-.600 3.600 0 6.200 2.800 6.200 7.800z"/>',
  ),
  code: svg(
    '<path d="M8.700 4.200 11 6.500 5.500 12 11 17.500 8.700 19.800.900 12zM15.300 4.200 13 6.500 18.500 12 13 17.500l2.300 2.300L23.100 12z"/>',
  ),
  direction: svg(
    '<path d="M8.500 1.500h7l1.800 4.200-3 3.300 3.200 9.500L12 23l-5.500-4.500L9.700 9l-3-3.300z"/>',
  ),
};

export const NOMS_JAUGE: Readonly<Record<Jauge, string>> = {
  equipe: 'Équipe',
  code: 'Code',
  direction: 'Direction',
};

export const FLECHE_HAUT =
  '<svg class="fleche haut" viewBox="0 0 10 8" aria-hidden="true"><path d="M5 0l5 8H0z"/></svg>';
export const FLECHE_BAS =
  '<svg class="fleche bas" viewBox="0 0 10 8" aria-hidden="true"><path d="M5 8L0 0h10z"/></svg>';

export const ICONES = {
  pause: svg('<path d="M5 3h5v18H5zM14 3h5v18h-5z"/>'),
  fermer: svg(
    '<path d="M5.300 2.500 12 9.200l6.700-6.700 2.800 2.800L14.800 12l6.700 6.700-2.800 2.800L12 14.800l-6.700 6.700-2.800-2.800L9.200 12 2.500 5.300z"/>',
  ),
  reglages: svg(
    '<path d="M3 4h10v4H3zM17 4h4v4h-4zM3 16h4v4H3zM11 16h10v4H11zM13.500 2h3v8h-3zM7.500 14h3v8h-3z"/>',
  ),
  collection: svg('<path d="M2 3h9v11H2zM13 3h9v11h-9zM2 16h9v5H2zM13 16h9v5h-9z"/>'),
  descendre: svg('<path d="M9 2h6v10h6.500L12 22.500 2.500 12H9z"/>'),
  partager: svg('<path d="M12 1.500 18.500 8h-4v8h-5V8h-4zM2.500 13h4v6h11v-6h4v10h-19z"/>'),
  bureau: svg('<path d="M2 6h7l2 3h11v12H2zM4 2h16v2.500H4z"/>'),
  chlack: svg('<path d="M2 3h20v14H11l-6 5v-5H2z"/>'),
  equipe: ICONES_JAUGE.equipe,
  calme: svg(
    '<path fill-rule="evenodd" d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM6.500 8h4v3.500h-4zM13.500 8h4v3.500h-4zM6 14.500h12c-1 3-3.300 4.500-6 4.500s-5-1.500-6-4.500z"/>',
  ),
  cafe: svg(
    '<path d="M3 8h14v2h2.500a3.500 3.500 0 0 1 0 7H17a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM17 12.500v2h2.500a1 1 0 0 0 0-2zM6 1h2.500v5H6zM11 1h2.500v5H11z"/>',
  ),
  conge: svg(
    '<path d="M12 5a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM10.700 0h2.600v3.500h-2.600zM10.700 18.500h2.600V22h-2.600zM0 9.700h4v2.600H0zM20 9.700h4v2.600h-4z"/>',
  ),
  denonce: svg('<path d="M2 9h5l11-6v18L7 15H2zM20 8.500a4 4 0 0 1 0 7zM5 16.500h4V22H5z"/>'),
  vire: svg('<path d="M2 2h11v5h-3V5H5v14h5v-2h3v5H2zM15 6l7 6-7 6v-4H8v-4h7z"/>'),
  prod: svg('<path d="M3 1h3v22H3zM7 2h14l-4 5.500 4 5.500H7z"/>'),
} as const;
