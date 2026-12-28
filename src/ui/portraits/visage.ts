import type { Bouche, Humain, Visage } from './types';

export const CX = 160;
const OMBRE = '#2a0620';
const ENCRE = '#1c0a16';

export function yeuxY(v: Visage): number {
  return v.haut + (v.bas - v.haut) * 0.5;
}

export function cheminTete(v: Visage): string {
  const { tempes: t, machoire: m, menton: c, haut, bas } = v;
  const h = bas - haut;
  const yt = haut + h * 0.4;
  const ym = haut + h * 0.76;
  return [
    `M${CX - t} ${yt}`,
    `C${CX - t} ${haut + h * 0.08} ${CX - t * 0.62} ${haut} ${CX} ${haut}`,
    `C${CX + t * 0.62} ${haut} ${CX + t} ${haut + h * 0.08} ${CX + t} ${yt}`,
    `C${CX + t} ${yt + h * 0.16} ${CX + m} ${ym - h * 0.1} ${CX + m} ${ym}`,
    `C${CX + m} ${ym + h * 0.14} ${CX + c} ${bas} ${CX} ${bas}`,
    `C${CX - c} ${bas} ${CX - m} ${ym + h * 0.14} ${CX - m} ${ym}`,
    `C${CX - m} ${ym - h * 0.1} ${CX - t} ${yt + h * 0.16} ${CX - t} ${yt}Z`,
  ].join('');
}

function oeil(h: Humain, x: number, cote: 1 | -1, id: string): string {
  const { taille: r, paupiere, pupille, iris = ENCRE, blanc = '#fff6ea' } = h.yeux;
  const y = yeuxY(h.visage);
  const rx = r;
  const ry = r * 1.08;
  if (paupiere >= 1) {
    return `<path d="M${x - r} ${y} Q${x} ${y + r * 0.8} ${x + r} ${y}" fill="none" stroke="${ENCRE}" stroke-width="5" stroke-linecap="round"/>`;
  }
  const clip = `oeil-${id}-${cote}`;
  const bord = y - ry + 2 * ry * paupiere;
  const pente = h.sourcils * 0.18 * cote;
  return `
    <clipPath id="${clip}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/></clipPath>
    <g clip-path="url(#${clip})">
      <rect x="${x - rx}" y="${y - ry}" width="${rx * 2}" height="${ry * 2}" fill="${blanc}"/>
      <rect x="${x - rx}" y="${y - ry}" width="${rx * 2}" height="${ry * 0.7}" fill="${OMBRE}" opacity=".16"/>
      <g class="pupille">
        <circle cx="${x}" cy="${y + 1}" r="${pupille}" fill="${iris}"/>
        ${iris === ENCRE ? '' : `<ellipse cx="${x}" cy="${y + 1}" rx="${pupille * 0.3}" ry="${pupille * 0.85}" fill="${ENCRE}"/>`}
        <circle cx="${x - pupille * 0.35}" cy="${y - pupille * 0.35}" r="${pupille * 0.28}" fill="#fff"/>
      </g>
      <path class="paupiere" d="M${x - rx - 2} ${y - ry - 4} H${x + rx + 2} V${bord + pente} L${x - rx - 2} ${bord - pente}Z" fill="${h.peau}"/>
      <path class="paupiere" d="M${x - rx - 2} ${y - ry - 4} H${x + rx + 2} V${bord + pente} L${x - rx - 2} ${bord - pente}Z" fill="${OMBRE}" opacity=".3"/>
    </g>
    <path d="M${x - rx} ${bord - pente} L${x + rx} ${bord + pente}" stroke="${ENCRE}" stroke-width="${paupiere > 0.08 ? 4 : 0}" stroke-linecap="round"/>
    <rect class="cil" x="${x - rx - 1}" y="${y - ry - 1}" width="${rx * 2 + 2}" height="${ry * 2 + 2}" rx="${r}" fill="${h.peau}"/>`;
}

function sourcil(h: Humain, x: number, cote: 1 | -1): string {
  const { taille: r } = h.yeux;
  const y = yeuxY(h.visage) - r * 1.55;
  const l = r * 1.15;
  const couleur = h.cheveux === 'rases' || h.cheveux === 'couronne' ? ENCRE : h.couleurCheveux;
  return `<g class="sourcil" style="transform-origin:${x}px ${y}px"><path transform="rotate(${h.sourcils * -cote} ${x} ${y})" d="M${x - l} ${y + 3} Q${x} ${y - 7} ${x + l} ${y + 3} L${x + l} ${y - 3} Q${x} ${y - 14} ${x - l} ${y - 3}Z" fill="${couleur}"/></g>`;
}

const BOUCHES: Record<Bouche, (y: number, l: number) => string> = {
  sourire: (y, l) =>
    `<path d="M${CX - l} ${y - 4} Q${CX} ${y + 18} ${CX + l} ${y - 4}" fill="none" stroke="${ENCRE}" stroke-width="5" stroke-linecap="round"/>`,
  dents: (y, l) =>
    `<path d="M${CX - l - 4} ${y - 8} Q${CX} ${y} ${CX + l + 4} ${y - 8} Q${CX + l - 4} ${y + 20} ${CX} ${y + 21} Q${CX - l + 4} ${y + 20} ${CX - l - 4} ${y - 8}Z" fill="${ENCRE}"/>
     <path d="M${CX - l} ${y - 5} Q${CX} ${y + 3} ${CX + l} ${y - 5} L${CX + l - 5} ${y + 7} Q${CX} ${y + 13} ${CX - l + 5} ${y + 7}Z" fill="#fff6ea"/>`,
  plate: (y, l) =>
    `<path d="M${CX - l * 0.8} ${y + 2} H${CX + l * 0.8}" stroke="${ENCRE}" stroke-width="5" stroke-linecap="round"/>`,
  moue: (y, l) =>
    `<path d="M${CX - l * 0.8} ${y + 8} Q${CX} ${y - 8} ${CX + l * 0.8} ${y + 8}" fill="none" stroke="${ENCRE}" stroke-width="5" stroke-linecap="round"/>`,
  rictus: (y, l) =>
    `<path d="M${CX - l * 0.7} ${y + 5} Q${CX + l * 0.3} ${y + 9} ${CX + l} ${y - 8}" fill="none" stroke="${ENCRE}" stroke-width="5" stroke-linecap="round"/>`,
  ouverte: (y, l) =>
    `<ellipse cx="${CX}" cy="${y + 5}" rx="${l * 0.55}" ry="${l * 0.62}" fill="${ENCRE}"/><ellipse cx="${CX}" cy="${y + 12}" rx="${l * 0.34}" ry="${l * 0.24}" fill="#e0475a"/>`,
  pincee: (y, l) =>
    `<path d="M${CX - l * 0.4} ${y + 2} Q${CX} ${y - 4} ${CX + l * 0.4} ${y + 2} Q${CX} ${y + 10} ${CX - l * 0.4} ${y + 2}Z" fill="#c22b46"/>`,
  crocs: (y, l) =>
    `<path d="M${CX - l - 8} ${y - 8} Q${CX} ${y + 4} ${CX + l + 8} ${y - 8} Q${CX + l} ${y + 24} ${CX} ${y + 24} Q${CX - l} ${y + 24} ${CX - l - 8} ${y - 8}Z" fill="${ENCRE}"/>
     <path d="M${CX - l} ${y - 5} l7 15 l8 -12Z M${CX + l} ${y - 5} l-7 15 l-8 -12Z M${CX - 11} ${y - 2} h22 v7 h-22Z" fill="#fff6ea"/>`,
};

/** `sousTraits` : ce qui se dessine sur la peau mais sous les yeux et la bouche (la barbe). */
export function tete(h: Humain, id: string, sousTraits: string): string {
  const v = h.visage;
  const chemin = cheminTete(v);
  const y = yeuxY(v);
  const bouche = v.haut + (v.bas - v.haut) * 0.79;
  const nez = v.haut + (v.bas - v.haut) * 0.64;
  const { ecart } = h.yeux;
  const oreille = (cote: 1 | -1): string =>
    `<ellipse cx="${CX + cote * (v.tempes - 1)}" cy="${y + 6}" rx="12" ry="17" fill="${h.peau}"/><ellipse cx="${CX + cote * (v.tempes - 1)}" cy="${y + 6}" rx="${cote > 0 ? 12 : 6}" ry="${cote > 0 ? 17 : 10}" fill="${OMBRE}" opacity=".25"/>`;
  return `
    ${oreille(-1)}${oreille(1)}
    <clipPath id="tete-${id}"><path d="${chemin}"/></clipPath>
    <path d="${chemin}" fill="${h.peau}"/>
    <g clip-path="url(#tete-${id})">
      <path d="M${CX + v.tempes * 0.28} ${v.haut - 10} Q${CX + v.tempes * 0.62} ${y} ${CX + v.machoire * 0.12} ${v.bas + 10} H320 V0Z" fill="${OMBRE}" opacity=".22"/>
      <ellipse cx="${CX - v.tempes * 0.5}" cy="${v.haut + 34}" rx="${v.tempes * 0.42}" ry="22" fill="#fff" opacity=".13"/>
    </g>
    ${sousTraits}
    ${oeil(h, CX - ecart, -1, id)}${oeil(h, CX + ecart, 1, id)}
    ${sourcil(h, CX - ecart, -1)}${sourcil(h, CX + ecart, 1)}
    <path d="M${CX - 2} ${y + 6} L${CX + 13} ${nez + 5} Q${CX + 4} ${nez + 12} ${CX - 8} ${nez + 7}" fill="${OMBRE}" opacity=".3"/>
    ${BOUCHES[h.bouche](bouche, Math.min(26, v.machoire * 0.5))}`;
}
