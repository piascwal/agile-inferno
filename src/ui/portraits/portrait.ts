import type { Humeur } from '../../jeu/equipe';
import { accessoires, barbe, cornes } from './accessoires';
import { cheveuxDerriere, cheveuxDevant } from './cheveux';
import { CREATURES } from './creatures';
import { tenue } from './tenues';
import type { Accessoire, Apparence, Humain, Motif } from './types';
import { tete } from './visage';

const LARGEUR = 320;
const HAUTEUR = 340;
/** Le fond déborde largement : un portrait peut remplir un cadre très allongé. */
const DEBORD = 900;

/** Ces accessoires passent par-dessus les cornes ; les autres en dessous. */
const COUVRE_CHEF: readonly Accessoire[] = ['casquette', 'beret', 'visiere', 'casque'];

let compteur = 0;

function rayons(c: string): string {
  const n = 14;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const b = a + Math.PI / n;
    d += `M160 170 L${160 + Math.cos(a) * DEBORD} ${170 + Math.sin(a) * DEBORD} L${160 + Math.cos(b) * DEBORD} ${170 + Math.sin(b) * DEBORD}Z`;
  }
  return `<path d="${d}" fill="${c}"/>`;
}

function motif(genre: Motif, c: string, id: string): string {
  if (genre === 'rayons') return rayons(c);
  if (genre === 'ondes') {
    return [230, 180, 130, 80]
      .map((r, i) => `<circle cx="160" cy="180" r="${r}" fill="${c}" opacity="${0.35 + i * 0.2}"/>`)
      .join('');
  }
  const cellules: Record<'points' | 'bandes' | 'grille', string> = {
    points: `<circle cx="7" cy="7" r="4.6" fill="${c}"/><circle cx="20" cy="20" r="4.6" fill="${c}"/>`,
    bandes: `<path d="M-4 30 L30 -4 M9 43 L43 9 M-17 17 L17 -17" stroke="${c}" stroke-width="9"/>`,
    grille: `<path d="M0 0 H26 V26" fill="none" stroke="${c}" stroke-width="6"/>`,
  };
  return `<pattern id="motif-${id}" width="26" height="26" patternUnits="userSpaceOnUse">${cellules[genre]}</pattern><rect x="${-DEBORD}" y="-200" width="${LARGEUR + 2 * DEBORD}" height="760" fill="url(#motif-${id})"/>`;
}

function humain(h: Humain, id: string): string {
  const tous = h.accessoires ?? [];
  const dessus = tous.filter((a) => COUVRE_CHEF.includes(a));
  const dessous = tous.filter((a) => !COUVRE_CHEF.includes(a));
  return `
    ${cheveuxDerriere(h)}
    <g class="buste">${tenue(h)}</g>
    <g class="tete">
      ${tete(h, id, barbe(h, `tete-${id}`))}
      ${cheveuxDevant(h)}
      ${accessoires({ ...h, accessoires: dessous })}
      ${cornes(h)}
      ${accessoires({ ...h, accessoires: dessus })}
    </g>`;
}

/** Le même visage, selon ce qu'il endure. */
function sous(h: Humain, humeur: Humeur): Humain {
  if (humeur === 'calme') return h;
  const accessoires = [...new Set<Accessoire>([...(h.accessoires ?? []), 'cernes'])];
  if (humeur === 'tendu') {
    const yeux = { ...h.yeux, paupiere: Math.max(0.34, h.yeux.paupiere) };
    return { ...h, accessoires, yeux, sourcils: -16, bouche: 'plate' };
  }
  const yeux = {
    ...h.yeux,
    taille: h.yeux.taille * 1.16,
    paupiere: 0,
    pupille: h.yeux.pupille * 0.52,
    blanc: '#ffd9cf',
  };
  return { ...h, accessoires, yeux, sourcils: 24, bouche: 'moue' };
}

function corps(a: Apparence, id: string, humeur: Humeur): string {
  const { modele } = a;
  if (modele.genre !== 'humain') return CREATURES[modele.genre];
  const goutte =
    humeur === 'calme'
      ? ''
      : '<path class="goutte" d="M232 92 q14 22 0 30 q-14 -8 0 -30Z" fill="#8fe3ff"/>';
  return humain(sous(modele, humeur), id) + goutte;
}

/** Le personnage seul, sans fond. */
export function dessineSilhouette(a: Apparence, humeur: Humeur = 'calme'): string {
  return `<svg class="portrait" viewBox="0 0 ${LARGEUR} ${HAUTEUR}" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g class="figure">${corps(a, `p${++compteur}`, humeur)}</g></svg>`;
}

/** Rend un portrait en SVG. Chaque appel a ses propres identifiants : on peut en afficher plusieurs. */
/** `buste` : cadré sur le visage, quelle que soit la forme du cadre. */
export function dessinePortrait(a: Apparence, humeur: Humeur = 'calme', buste = false): string {
  const id = `p${++compteur}`;
  const [clair, fonce] = a.fond;
  return `<svg class="portrait ${buste ? 'buste' : ''}" viewBox="0 0 ${LARGEUR} ${HAUTEUR}" preserveAspectRatio="${buste ? 'xMidYMin meet' : 'xMidYMax slice'}" aria-hidden="true">
    <defs><linearGradient id="lueur-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#ff3a10" stop-opacity="0"/><stop offset="1" stop-color="#ff3a10" stop-opacity=".24"/></linearGradient></defs>
    <rect x="${-DEBORD}" y="-200" width="${LARGEUR + 2 * DEBORD}" height="760" fill="${clair}"/>
    <g opacity=".55">${motif(a.motif, fonce, id)}</g>
    <g class="figure">${corps(a, id, humeur)}</g>
    <rect class="lueur" x="${-DEBORD}" width="${LARGEUR + 2 * DEBORD}" height="${HAUTEUR}" fill="url(#lueur-${id})"/>
  </svg>`;
}
