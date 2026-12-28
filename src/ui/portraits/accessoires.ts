import type { Accessoire, Humain } from './types';
import { CX, yeuxY } from './visage';

const ENCRE = '#1c0a16';

type Dessin = (h: Humain) => string;

function verres(h: Humain, forme: (x: number) => string): string {
  const y = yeuxY(h.visage);
  const e = h.yeux.ecart;
  const t = h.visage.tempes;
  return `${forme(CX - e)}${forme(CX + e)}<path d="M${CX - 7} ${y - 3} Q${CX} ${y - 9} ${CX + 7} ${y - 3} M${CX - e - 22} ${y - 4} L${CX - t} ${y - 8} M${CX + e + 22} ${y - 4} L${CX + t} ${y - 8}" fill="none" stroke="${h.couleurDetail}" stroke-width="5" stroke-linecap="round"/>`;
}

/** Dessins posés par-dessus le visage. */
const DESSINS: Record<Accessoire, Dessin> = {
  lunettesRondes: (h) => {
    const y = yeuxY(h.visage);
    return verres(
      h,
      (x) =>
        `<circle cx="${x}" cy="${y}" r="23" fill="#fff" fill-opacity=".16" stroke="${h.couleurDetail}" stroke-width="6"/><path d="M${x - 13} ${y + 6} L${x + 1} ${y - 15}" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/>`,
    );
  },
  lunettesCarrees: (h) => {
    const y = yeuxY(h.visage);
    return verres(
      h,
      (x) =>
        `<rect x="${x - 23}" y="${y - 17}" width="46" height="33" rx="7" fill="#fff" fill-opacity=".14" stroke="${h.couleurDetail}" stroke-width="7"/><path d="M${x - 13} ${y + 7} L${x - 1} ${y - 10}" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/>`,
    );
  },
  lunettesNoires: (h) => {
    const y = yeuxY(h.visage);
    const e = h.yeux.ecart;
    const t = h.visage.tempes;
    return `<path d="M${CX - t} ${y - 16} H${CX + t} L${CX + t - 4} ${y - 4} Q${CX + e + 4} ${y + 30} ${CX + 8} ${y + 2} Q${CX} ${y - 6} ${CX - 8} ${y + 2} Q${CX - e - 4} ${y + 30} ${CX - t + 4} ${y - 4}Z" fill="${ENCRE}"/>
      <path d="M${CX - e - 16} ${y - 9} h20 l-12 18Z M${CX + e - 12} ${y - 9} h20 l-12 18Z" fill="#fff" opacity=".3"/>`;
  },
  casque: (h) => {
    const y = yeuxY(h.visage) + 4;
    const t = h.visage.tempes + 9;
    const c = h.couleurDetail;
    return `<path d="M${CX - t} ${y - 10} C${CX - t - 6} ${h.visage.haut - 42} ${CX + t + 6} ${h.visage.haut - 42} ${CX + t} ${y - 10}" fill="none" stroke="${c}" stroke-width="13"/>
      <path d="M${CX - t + 8} ${h.visage.haut + 6} Q${CX - 34} ${h.visage.haut - 26} ${CX} ${h.visage.haut - 27}" fill="none" stroke="#fff" stroke-width="4" opacity=".4" stroke-linecap="round"/>
      <rect x="${CX - t - 16}" y="${y - 26}" width="30" height="54" rx="14" fill="${c}"/><rect x="${CX + t - 14}" y="${y - 26}" width="30" height="54" rx="14" fill="${c}"/>
      <rect x="${CX + t}" y="${y - 26}" width="16" height="54" rx="8" fill="#2a0620" opacity=".3"/>`;
  },
  oreillette: (h) => {
    const y = yeuxY(h.visage);
    const t = h.visage.tempes;
    return `<circle cx="${CX - t + 1}" cy="${y + 8}" r="11" fill="${ENCRE}"/><path d="M${CX - t} ${y + 14} Q${CX - t + 8} ${y + 52} ${CX - 30} ${y + 52}" fill="none" stroke="${ENCRE}" stroke-width="5" stroke-linecap="round"/><circle cx="${CX - t + 1}" cy="${y + 8}" r="4" fill="#3de0b0"/>`;
  },
  postits: (h) => {
    const y = h.visage.haut;
    const note = (x: number, py: number, a: number, c: string): string =>
      `<g transform="rotate(${a} ${x} ${py})"><rect x="${x - 17}" y="${py - 17}" width="34" height="34" fill="${c}"/><path d="M${x - 10} ${py - 6} h20 M${x - 10} ${py + 2} h14" stroke="${ENCRE}" stroke-width="3" opacity=".6"/><path d="M${x + 17} ${py + 7} v10 h-10Z" fill="${ENCRE}" opacity=".22"/></g>`;
    return (
      note(CX - 6, y + 22, -8, '#ffd84a') +
      note(CX + 48, y + 112, 12, '#ff8ac2') +
      note(CX - 92, 306, -14, '#7fe3ff') +
      note(CX + 82, 312, 9, '#b8f26a')
    );
  },
  badge: () =>
    `<path d="M${CX - 44} 262 L${CX - 26} 345 M${CX + 44} 262 L${CX - 4} 345" stroke="#ff4a1c" stroke-width="8"/><rect x="${CX - 40}" y="318" width="50" height="40" rx="5" fill="#fff6ea"/><rect x="${CX - 33}" y="326" width="16" height="16" fill="#ff4a1c"/>`,
  moustache: (h) => {
    const y = h.visage.haut + (h.visage.bas - h.visage.haut) * 0.735;
    return `<path d="M${CX} ${y - 5} Q${CX - 16} ${y - 14} ${CX - 38} ${y + 10} Q${CX - 18} ${y + 14} ${CX} ${y + 5} Q${CX + 18} ${y + 14} ${CX + 38} ${y + 10} Q${CX + 16} ${y - 14} ${CX} ${y - 5}Z" fill="${h.couleurCheveux}"/>`;
  },
  barbe: () => '',
  bouc: (h) => {
    const b = h.visage.bas;
    return `<path d="M${CX - 15} ${b - 16} Q${CX} ${b - 24} ${CX + 15} ${b - 16} L${CX + 5} ${b + 20} L${CX} ${b + 26} L${CX - 5} ${b + 20}Z" fill="${h.couleurCheveux}"/>`;
  },
  casquette: (h) => {
    const y = h.visage.haut + 34;
    const t = h.visage.tempes + 9;
    const c = h.couleurDetail;
    return `<path d="M${CX - t} ${y} C${CX - t} ${y - 72} ${CX + t} ${y - 72} ${CX + t} ${y}Z" fill="${c}"/><path d="M${CX + 16} ${y - 53} C${CX + t} ${y - 48} ${CX + t} ${y - 20} ${CX + t} ${y} H${CX + 34}Z" fill="${ENCRE}" opacity=".22"/>
      <path d="M${CX - t - 26} ${y + 7} Q${CX - 30} ${y - 18} ${CX + t} ${y - 5} L${CX + t} ${y + 5} Q${CX - 20} ${y + 2} ${CX - t - 26} ${y + 7}Z" fill="${c}"/><path d="M${CX - t - 26} ${y + 7} Q${CX - 30} ${y - 18} ${CX + t} ${y - 5} L${CX + t} ${y + 5} Q${CX - 20} ${y + 2} ${CX - t - 26} ${y + 7}Z" fill="${ENCRE}" opacity=".35"/>
      <circle cx="${CX}" cy="${y - 54}" r="6" fill="${ENCRE}" opacity=".4"/><rect x="${CX - 30}" y="${y - 40}" width="32" height="20" rx="4" fill="#fff6ea"/><path d="M${CX - 24} ${y - 30} h20" stroke="#ff4a1c" stroke-width="5"/>`;
  },
  beret: (h) => {
    const y = h.visage.haut + 14;
    const c = h.couleurDetail;
    return `<path d="M${CX - 66} ${y + 8} C${CX - 100} ${y - 30} ${CX - 30} ${y - 62} ${CX + 30} ${y - 52} C${CX + 104} ${y - 42} ${CX + 104} ${y + 6} ${CX + 62} ${y + 10} Q${CX} ${y - 14} ${CX - 66} ${y + 8}Z" fill="${c}"/><path d="M${CX + 40} ${y - 50} C${CX + 104} ${y - 42} ${CX + 104} ${y + 6} ${CX + 62} ${y + 10} Q${CX + 40} ${y} ${CX + 24} ${y - 2} Q${CX + 58} ${y - 20} ${CX + 40} ${y - 50}Z" fill="${ENCRE}" opacity=".25"/><path d="M${CX + 6} ${y - 52} l4 -16" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
  },
  boucles: (h) => {
    const y = yeuxY(h.visage) + 32;
    const t = h.visage.tempes;
    return [-1, 1]
      .map(
        (s) =>
          `<circle cx="${CX + s * (t + 1)}" cy="${y + 6}" r="12" fill="none" stroke="#ffc83d" stroke-width="5"/>`,
      )
      .join('');
  },
  perles: () =>
    Array.from({ length: 9 }, (_, i) => {
      const a = Math.PI * (0.12 + (i / 8) * 0.76);
      return `<circle cx="${CX - Math.cos(a) * 44}" cy="${250 + Math.sin(a) * 32}" r="7" fill="#fff6ea"/>`;
    }).join(''),
  visiere: (h) => {
    const y = h.visage.haut + 26;
    const t = h.visage.tempes;
    return `<path d="M${CX - t - 3} ${y - 10} Q${CX} ${y - 34} ${CX + t + 3} ${y - 10} V${y + 4} Q${CX} ${y - 18} ${CX - t - 3} ${y + 4}Z" fill="${ENCRE}"/><path d="M${CX - t - 16} ${y + 22} Q${CX} ${y - 34} ${CX + t + 16} ${y + 22} Q${CX} ${y + 2} ${CX - t - 16} ${y + 22}Z" fill="#3de0b0" opacity=".85"/>`;
  },
  monocle: (h) => {
    const y = yeuxY(h.visage);
    const x = CX + h.yeux.ecart;
    return `<circle cx="${x}" cy="${y}" r="24" fill="#fff" fill-opacity=".18" stroke="#ffc83d" stroke-width="6"/><path d="M${x + 20} ${y + 14} Q${x + 34} ${y + 80} ${CX + 48} 290" fill="none" stroke="#ffc83d" stroke-width="3"/>`;
  },
  aureole: (h) =>
    `<g class="aureole"><ellipse cx="${CX}" cy="${h.visage.haut - 48}" rx="50" ry="12" fill="none" stroke="#ffe27a" stroke-width="8"/></g>`,
  cernes: (h) => {
    const y = yeuxY(h.visage) + h.yeux.taille + 5;
    const r = h.yeux.taille;
    return [-1, 1]
      .map((s) => {
        const x = CX + s * h.yeux.ecart;
        return `<path d="M${x - r} ${y - 5} Q${x} ${y + 13} ${x + r} ${y - 5} Q${x} ${y + 4} ${x - r} ${y - 5}Z" fill="#5a1d55" opacity=".6"/>`;
      })
      .join('');
  },
  joues: (h) => {
    const y = yeuxY(h.visage) + 30;
    return [-1, 1]
      .map(
        (s) =>
          `<ellipse cx="${CX + s * (h.visage.tempes - 20)}" cy="${y}" rx="13" ry="8" fill="#ff4a4a" opacity=".35"/>`,
      )
      .join('');
  },
  cigare: (h) => {
    const y = h.visage.haut + (h.visage.bas - h.visage.haut) * 0.81;
    return `<g transform="rotate(16 ${CX + 14} ${y})"><rect x="${CX + 12}" y="${y - 6}" width="56" height="13" rx="4" fill="#7a3d1c"/><rect x="${CX + 26}" y="${y - 6}" width="8" height="13" fill="#ffc83d"/><rect x="${CX + 64}" y="${y - 6}" width="11" height="13" rx="4" fill="#ff5a1c"/></g>`;
  },
};

/** La barbe se dessine sous la bouche : elle passe donc avant les traits du visage. */
export function barbe(h: Humain, idTete: string): string {
  if (!h.accessoires?.includes('barbe')) return '';
  const v = h.visage;
  const y = v.haut + (v.bas - v.haut) * 0.68;
  return `<g clip-path="url(#${idTete})"><path d="M${CX - 100} ${y - 26} Q${CX - v.machoire + 16} ${y + 4} ${CX - 24} ${y} Q${CX} ${y - 10} ${CX + 24} ${y} Q${CX + v.machoire - 16} ${y + 4} ${CX + 100} ${y - 26} V${v.bas + 10} H${CX - 100}Z" fill="${h.couleurCheveux}"/></g>
    <path d="M${CX - v.machoire + 6} ${v.bas - 30} Q${CX} ${v.bas + 46} ${CX + v.machoire - 6} ${v.bas - 30} Q${CX} ${v.bas + 8} ${CX - v.machoire + 6} ${v.bas - 30}Z" fill="${h.couleurCheveux}"/>`;
}

export function accessoires(h: Humain): string {
  return (h.accessoires ?? []).map((a) => DESSINS[a](h)).join('');
}

export function cornes(h: Humain): string {
  const t = h.cornes ?? 0;
  if (t <= 0) return '';
  const { tempes, haut } = h.visage;
  const corne = (s: 1 | -1): string => {
    const x = CX + s * tempes * 0.6;
    const y = haut + 14;
    const l = 30 * t;
    const b = 13 + 4 * t;
    const pointe = `${x + s * l * 0.75} ${y - 18 - l * 1.7}`;
    return `<path d="M${x - s * b} ${y - 6} Q${x + s * l * 0.1} ${y - l} ${pointe} Q${x + s * (l + b)} ${y - l * 0.6} ${x + s * b} ${y + 10}Z" fill="#f3d9b8"/>
      <path d="M${x + s * 2} ${y} Q${x + s * l * 0.5} ${y - l * 0.8} ${pointe} Q${x + s * (l + b)} ${y - l * 0.6} ${x + s * b} ${y + 10}Z" fill="#8a3a2e" opacity=".55"/>`;
  };
  return corne(-1) + corne(1);
}
