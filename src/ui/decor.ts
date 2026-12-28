import { creeAlea, type Alea } from '../moteur/hasard';
import { el } from './dom';

interface Palette {
  readonly haut: string;
  readonly bas: string;
  readonly lueur: string;
  readonly neon: string;
}

/** Du néon blafard de l'accueil jusqu'à la salle du comité. */
const PALETTES: readonly Palette[] = [
  { haut: '#0f2b33', bas: '#1d5a5e', lueur: '#8ff0dc', neon: '#d8fff4' },
  { haut: '#2c0f35', bas: '#7a2360', lueur: '#ff7ac0', neon: '#ffd3ec' },
  { haut: '#2e1a08', bas: '#8a5212', lueur: '#ffc83d', neon: '#fff0b8' },
  { haut: '#08231a', bas: '#1d6340', lueur: '#6af0a0', neon: '#d6ffd9' },
  { haut: '#33080f', bas: '#96202a', lueur: '#ff5a4a', neon: '#ffc9b8' },
  { haut: '#170c3d', bas: '#4a2a9a', lueur: '#a98bff', neon: '#e4dcff' },
  { haut: '#330c04', bas: '#b53a0c', lueur: '#ff8a2c', neon: '#ffd9a0' },
  { haut: '#06173a', bas: '#1a4a94', lueur: '#6ab8ff', neon: '#d4ecff' },
  { haut: '#0d0306', bas: '#5c0a12', lueur: '#ff3a1c', neon: '#ffc83d' },
];

const L = 1600;
const H = 900;

function stalactites(alea: Alea, longueur: number, couleur: string, pas: number): string {
  let d = 'M-20 -20';
  for (let x = -20; x <= L + 20; x += pas) {
    d += `L${x} ${30 + alea() * longueur * 0.25} L${x + pas * 0.5} ${40 + alea() * longueur}`;
  }
  return `<path d="${d} L${L + 40} -20Z" fill="${couleur}"/>`;
}

function neons(profondeur: number, couleur: string): string {
  return [0, 1, 2, 3]
    .map((i) => {
      const e = 0.35 + i * 0.32;
      const y = 250 - i * 74;
      const casse = i % 2 === 1 && profondeur > 3;
      return [-1, 1]
        .map((s) => {
          const x = L / 2 + s * 330 * e;
          const l = 190 * e;
          return `<g class="${casse ? 'neon casse' : 'neon'}"><rect x="${x - l / 2}" y="${y}" width="${l}" height="${12 * e}" rx="4" fill="${couleur}"/><path d="M${x - l / 2} ${y + 12 * e} h${l} l${90 * e} ${240 * e} h${-l - 180 * e}Z" fill="${couleur}" opacity=".06"/></g>`;
        })
        .join('');
    })
    .join('');
}

function bureaux(alea: Alea, y: number, e: number, couleur: string, ecran: string): string {
  let sortie = '';
  for (let x = -60 + alea() * 60; x < L; x += 230 * e) {
    const l = 170 * e;
    const allume = alea() > 0.35;
    sortie += `<g fill="${couleur}"><rect x="${x}" y="${y - 96 * e}" width="${l}" height="${H - y + 96 * e}"/><rect x="${x - 14 * e}" y="${y - 30 * e}" width="${l + 28 * e}" height="${14 * e}"/>
      <rect x="${x + 44 * e}" y="${y - 158 * e}" width="${82 * e}" height="${54 * e}" rx="${5 * e}"/><rect x="${x + 78 * e}" y="${y - 106 * e}" width="${14 * e}" height="${16 * e}"/></g>
      ${allume ? `<rect class="ecran" x="${x + 50 * e}" y="${y - 152 * e}" width="${70 * e}" height="${42 * e}" rx="${3 * e}" fill="${ecran}" opacity=".55"/>` : ''}
      ${alea() > 0.5 ? `<path d="M${x + l * 0.2} ${y - 92 * e} q${-14 * e} ${-60 * e} ${22 * e} ${-66 * e} q${36 * e} ${6 * e} ${22 * e} ${66 * e}Z M${x + l * 0.2 + 22 * e} ${y - 150 * e} m${-15 * e} 0 a${15 * e} ${17 * e} 0 1 0 ${30 * e} 0 a${15 * e} ${17 * e} 0 1 0 ${-30 * e} 0" fill="${couleur}"/>` : ''}`;
  }
  return sortie;
}

function lave(profondeur: number): string {
  const y = H - 24 - profondeur * 15;
  const vague = (dy: number, c: string): string =>
    `<path d="M-20 ${y + dy} Q180 ${y + dy - 26} 380 ${y + dy} T780 ${y + dy} T1180 ${y + dy} T1640 ${y + dy} V${H + 20} H-20Z" fill="${c}"/>`;
  return `<g class="lave">${vague(0, '#a81c08')}${vague(22, '#ff4a1c')}${vague(46, '#ffb02c')}</g>`;
}

function scene(etage: number): string {
  const p = PALETTES[etage - 1] ?? (PALETTES[0] as Palette);
  const alea = creeAlea(etage * 7919);
  const profondeur = etage - 1;
  return `<svg viewBox="0 0 ${L} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="fond-decor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${p.haut}"/><stop offset="1" stop-color="${p.bas}"/></linearGradient>
      <radialGradient id="halo-decor"><stop stop-color="${p.lueur}" stop-opacity=".55"/><stop offset="1" stop-color="${p.lueur}" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="${L}" height="${H}" fill="url(#fond-decor)"/>
    <ellipse cx="${L / 2}" cy="560" rx="760" ry="430" fill="url(#halo-decor)"/>
    ${neons(profondeur, p.neon)}
    <g opacity=".5">${bureaux(alea, 640, 0.62, p.haut, p.neon)}</g>
    ${profondeur > 1 ? stalactites(alea, 40 + profondeur * 34, p.haut, 120) : ''}
    <g opacity=".92">${bureaux(alea, 800, 1.05, p.haut, p.lueur)}</g>
    ${profondeur > 0 ? lave(profondeur) : ''}
  </svg>`;
}

/** Le paysage derrière la carte. */
export class Decor {
  readonly racine = el('<div class="decor" aria-hidden="true"></div>');

  montre(etage: number): string {
    this.racine.innerHTML = scene(etage);
    return PALETTES[etage - 1]?.lueur ?? '#ff7a3c';
  }
}
