import type { Creature } from './types';

const ENCRE = '#1c0a16';

function yeuxSimples(g: number, d: number, y: number, r: number, couleur: string): string {
  return `<g class="pupille">${[g, d].map((x) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.3}" fill="${couleur}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.5}" r="${r * 0.3}" fill="#fff"/>`).join('')}</g>`;
}

/** Freelance invisible : un drap de facturation. */
const FANTOME = `
  <path d="M62 345 V170 C62 40 258 40 258 170 V345 Q232 318 210 345 Q186 318 160 345 Q136 318 110 345 Q88 318 62 345Z" fill="#eef4ff" opacity=".92"/>
  <path d="M196 78 C240 92 258 126 258 170 V345 Q232 318 210 345 Q230 200 196 78Z" fill="#5b4a9a" opacity=".28"/>
  <path d="M92 150 Q100 92 140 78" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>
  ${yeuxSimples(128, 188, 156, 13, ENCRE)}
  <ellipse cx="158" cy="206" rx="13" ry="18" fill="${ENCRE}"/>
  <path d="M100 118 Q126 102 146 122 M172 122 Q194 104 216 120" stroke="${ENCRE}" stroke-width="6" fill="none" stroke-linecap="round"/>
  <g transform="rotate(-9 214 282)"><rect x="168" y="238" width="86" height="98" rx="4" fill="#fff6ea"/><path d="M180 258 h38 M180 274 h60 M180 288 h50" stroke="${ENCRE}" stroke-width="5" opacity=".35"/><path d="M182 314 h58" stroke="#ff4a1c" stroke-width="10"/></g>`;

/** IA maison : souriante, sûre d'elle, dans l'erreur. */
const ROBOT = `
  <path d="M60 345 Q60 270 120 264 H200 Q260 270 260 345Z" fill="#cfd6e6"/><path d="M180 264 H200 Q260 270 260 345 H206Z" fill="#3b2a66" opacity=".35"/>
  <rect x="140" y="232" width="40" height="40" fill="#8b93ad"/>
  <path d="M160 74 V42" stroke="#8b93ad" stroke-width="8"/><circle class="aureole" cx="160" cy="36" r="13" fill="#ff4a1c"/>
  <rect x="58" y="76" width="204" height="164" rx="44" fill="#eef1f8"/><path d="M196 76 h22 q44 0 44 44 v76 q0 44 -44 44 h-46 Q214 160 196 76Z" fill="#3b2a66" opacity=".26"/>
  <rect x="42" y="136" width="20" height="46" rx="8" fill="#8b93ad"/><rect x="258" y="136" width="20" height="46" rx="8" fill="#8b93ad"/>
  <rect x="80" y="102" width="160" height="112" rx="28" fill="#150b26"/>
  <g class="pupille" fill="none" stroke="#3de0b0" stroke-width="10" stroke-linecap="round"><path d="M106 146 q15 -20 30 0 M184 146 q15 -20 30 0"/></g>
  <path d="M122 174 Q160 210 198 174Z" fill="#3de0b0"/>
  <path d="M94 116 L128 108" stroke="#fff" stroke-width="7" opacity=".25" stroke-linecap="round"/>
  <rect x="132" y="292" width="56" height="30" rx="8" fill="#150b26"/><path d="M144 307 h32" stroke="#ff4a1c" stroke-width="6" stroke-linecap="round"/>`;

/** La machine à café : la seule collègue indispensable. */
const MACHINE = `
  <rect x="62" y="40" width="196" height="320" rx="20" fill="#d7263d"/><path d="M196 40 h42 q20 0 20 20 v300 h-62Z" fill="${ENCRE}" opacity=".28"/>
  <rect x="78" y="56" width="120" height="100" rx="12" fill="${ENCRE}"/>
  <ellipse cx="112" cy="106" rx="19" ry="21" fill="#fff6ea"/><ellipse cx="164" cy="106" rx="19" ry="21" fill="#fff6ea"/>
  ${yeuxSimples(114, 166, 110, 8, ENCRE)}
  <path d="M90 84 h44 v14 h-44Z M142 84 h44 v14 h-44Z" fill="${ENCRE}"/>
  <circle cx="228" cy="76" r="12" fill="#ffc83d"/><circle cx="228" cy="108" r="12" fill="#3de0b0"/><circle cx="228" cy="140" r="12" fill="#fff6ea"/>
  <rect x="84" y="176" width="152" height="128" rx="12" fill="${ENCRE}"/>
  <path d="M138 176 h44 v22 l-10 12 h-24 l-10 -12Z" fill="#b9c0d4"/>
  <path d="M160 210 v34" stroke="#7a3d1c" stroke-width="8"/>
  <path d="M130 244 h60 l-7 56 h-46Z" fill="#fff6ea"/><path d="M134 262 h52 l-2 18 h-48Z" fill="#ff4a1c"/>
  <path class="aureole" d="M142 232 q-10 -14 0 -26 M182 232 q10 -14 0 -26" stroke="#fff" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/>
  <path d="M74 66 V330" stroke="#fff" stroke-width="6" opacity=".3" stroke-linecap="round"/>`;

/** Le client : jamais là, toujours en train d'écrire. */
const TELEPHONE = `
  <path d="M36 345 C36 282 70 270 118 260 H202 C250 270 284 282 284 345Z" fill="#23304f"/><path d="M196 260 C250 270 284 282 284 345 H214Z" fill="${ENCRE}" opacity=".4"/>
  <path d="M126 256 L160 330 L194 256Z" fill="#fff6ea"/><path d="M150 266 h20 l5 10 -7 8 8 60 h-32 l8 -60 -7 -8Z" fill="#ffc83d"/>
  <path d="M124 250 L98 274 L116 286 L108 294 L154 345 L158 328Z M196 250 L222 274 L204 286 L212 294 L166 345 L162 328Z" fill="#31426b"/>
  <g transform="rotate(-5 160 146)"><rect x="92" y="34" width="136" height="222" rx="24" fill="${ENCRE}"/><rect x="102" y="46" width="116" height="198" rx="15" fill="#f4f0ff"/><path d="M182 46 h21 q15 0 15 15 v168 q0 15 -15 15 h-40Z" fill="#3b2a66" opacity=".16"/>
  <rect x="138" y="50" width="44" height="10" rx="5" fill="${ENCRE}"/>
  <rect x="112" y="76" width="74" height="26" rx="13" fill="#ff4a1c"/><path d="M124 89 h44" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <rect x="112" y="110" width="92" height="26" rx="13" fill="#ff4a1c"/><path d="M124 123 h62" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
  <rect x="112" y="150" width="82" height="46" rx="22" fill="#d9d2ee"/>
  <g class="points" fill="${ENCRE}"><circle cx="134" cy="173" r="7"/><circle cx="153" cy="173" r="7"/><circle cx="172" cy="173" r="7"/></g>
  <text x="112" y="224" font-size="17" font-weight="900" fill="#ff4a1c">URGENT ?!</text></g>`;

export const CREATURES: Record<Creature['genre'], string> = {
  fantome: FANTOME,
  robot: ROBOT,
  machine: MACHINE,
  telephone: TELEPHONE,
};
