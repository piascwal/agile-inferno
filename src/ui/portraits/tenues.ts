import type { Humain, Tenue } from './types';
import { CX } from './visage';

const OMBRE = '#2a0620';

/** Buste : épaules plus ou moins larges et tombantes. */
function buste(couleur: string, largeur: number, y = 262): string {
  const d = `M${CX - largeur} 345 C${CX - largeur} ${y + 26} ${CX - largeur + 26} ${y + 10} ${CX - 44} ${y} L${CX + 44} ${y} C${CX + largeur - 26} ${y + 10} ${CX + largeur} ${y + 26} ${CX + largeur} 345Z`;
  return `<path d="${d}" fill="${couleur}"/><path d="M${CX + 30} ${y} C${CX + largeur - 26} ${y + 10} ${CX + largeur} ${y + 26} ${CX + largeur} 345 H${CX + 62}Z" fill="${OMBRE}" opacity=".3"/>`;
}

const TENUES: Record<Tenue, (c: string, d: string) => string> = {
  costume: (c, d) => `
    ${buste(c, 128, 258)}
    <path d="M${CX - 34} 250 L${CX} 330 L${CX + 34} 250Z" fill="#fff6ea"/>
    <path d="M${CX - 10} 268 h20 l5 12 -8 8 9 60 h-32 l9 -60 -8 -8Z" fill="${d}"/>
    <path d="M${CX - 36} 246 L${CX - 62} 270 L${CX - 44} 284 L${CX - 54} 292 L${CX - 6} 345 L${CX - 4} 326Z" fill="${c}"/>
    <path d="M${CX + 36} 246 L${CX + 62} 270 L${CX + 44} 284 L${CX + 54} 292 L${CX + 6} 345 L${CX + 4} 326Z" fill="${c}"/>
    <path d="M${CX - 36} 246 L${CX - 62} 270 L${CX - 44} 284 L${CX - 54} 292 L${CX - 6} 345 L${CX - 4} 326Z" fill="#fff" opacity=".12"/>
    <path d="M${CX - 34} 244 L${CX - 40} 264 L${CX - 8} 276 L${CX} 266 L${CX + 8} 276 L${CX + 40} 264 L${CX + 34} 244 L${CX} 262Z" fill="#fff"/>`,
  tailleur: (c, d) => `
    ${buste(c, 112, 262)}
    <path d="M${CX - 32} 254 L${CX} 326 L${CX + 32} 254Z" fill="${d}"/>
    <path d="M${CX - 36} 250 Q${CX - 66} 276 ${CX - 60} 288 L${CX - 4} 345 L${CX} 324Z" fill="${c}"/>
    <path d="M${CX + 36} 250 Q${CX + 66} 276 ${CX + 60} 288 L${CX + 4} 345 L${CX} 324Z" fill="${c}"/>
    <path d="M${CX - 36} 250 Q${CX - 66} 276 ${CX - 60} 288 L${CX - 4} 345 L${CX} 324Z" fill="#fff" opacity=".16"/>`,
  colroule: (c, d) => `
    ${buste(c, 118)}
    <path d="M${CX - 37} 226 Q${CX} 240 ${CX + 37} 226 L${CX + 42} 270 Q${CX} 288 ${CX - 42} 270Z" fill="${c}"/>
    <path d="M${CX - 37} 226 Q${CX} 240 ${CX + 37} 226 L${CX + 38} 240 Q${CX} 254 ${CX - 38} 240Z" fill="${d}" opacity=".5"/>
    <path d="M${CX + 6} 236 Q${CX + 24} 234 ${CX + 37} 226 L${CX + 42} 270 Q${CX + 26} 281 ${CX + 8} 283Z" fill="${OMBRE}" opacity=".3"/>`,
  capuche: (c, d) => `
    <path d="M${CX - 86} 292 Q${CX - 80} 222 ${CX - 34} 224 H${CX + 34} Q${CX + 80} 222 ${CX + 86} 292Z" fill="${c}"/>
    <path d="M${CX - 86} 292 Q${CX - 80} 222 ${CX - 34} 224 H${CX + 34} Q${CX + 80} 222 ${CX + 86} 292Z" fill="${OMBRE}" opacity=".38"/>
    ${buste(c, 126, 268)}
    <path d="M${CX - 58} 262 Q${CX} 318 ${CX + 58} 262 L${CX + 44} 258 Q${CX} 292 ${CX - 44} 258Z" fill="${c}"/>
    <path d="M${CX - 58} 262 Q${CX} 318 ${CX + 58} 262 L${CX + 44} 258 Q${CX} 292 ${CX - 44} 258Z" fill="#fff" opacity=".13"/>
    <path d="M${CX - 24} 290 v38 M${CX + 24} 290 v32" stroke="${d}" stroke-width="6" stroke-linecap="round"/>`,
  tshirt: (c, d) => `
    ${buste(c, 112, 264)}
    <path d="M${CX - 46} 262 Q${CX} 300 ${CX + 46} 262" fill="none" stroke="${d}" stroke-width="9"/>`,
  chemise: (c, d) => `
    ${buste(c, 116, 262)}
    <path d="M${CX} 282 V345" stroke="${OMBRE}" stroke-width="3" opacity=".35"/>
    <circle cx="${CX}" cy="304" r="4" fill="${d}"/><circle cx="${CX}" cy="328" r="4" fill="${d}"/>
    <path d="M${CX - 38} 244 L${CX - 52} 276 L${CX - 14} 296 L${CX} 270Z M${CX + 38} 244 L${CX + 52} 276 L${CX + 14} 296 L${CX} 270Z" fill="${c}"/>
    <path d="M${CX - 38} 244 L${CX - 52} 276 L${CX - 14} 296 L${CX} 270Z" fill="#fff" opacity=".25"/>
    <path d="M${CX + 38} 244 L${CX + 52} 276 L${CX + 14} 296 L${CX} 270Z" fill="${OMBRE}" opacity=".14"/>`,
  gilet: (c, d) => `
    ${buste(d, 116, 262)}
    <path d="M${CX - 116} 345 C${CX - 116} 288 ${CX - 90} 272 ${CX - 48} 260 L${CX - 16} 345Z M${CX + 116} 345 C${CX + 116} 288 ${CX + 90} 272 ${CX + 48} 260 L${CX + 16} 345Z" fill="${c}"/>
    <path d="M${CX + 116} 345 C${CX + 116} 288 ${CX + 90} 272 ${CX + 48} 260 L${CX + 16} 345Z" fill="${OMBRE}" opacity=".26"/>
    <path d="M${CX - 40} 256 Q${CX} 292 ${CX + 40} 256" fill="none" stroke="#fff" stroke-width="7" opacity=".5"/>`,
};

export function tenue(h: Humain): string {
  const cou = `<path d="M${CX - 31} 205 H${CX + 31} L${CX + 40} 270 Q${CX} 296 ${CX - 40} 270Z" fill="${h.peau}"/><path d="M${CX - 31} 205 H${CX + 31} L${CX + 36} 250 Q${CX + 8} 262 ${CX - 34} 232Z" fill="${OMBRE}" opacity=".34"/>`;
  return cou + TENUES[h.tenue](h.couleurTenue, h.couleurDetail);
}
