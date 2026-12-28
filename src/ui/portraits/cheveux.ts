import type { Cheveux, Humain, Visage } from './types';
import { CX, yeuxY } from './visage';

interface Coupe {
  readonly derriere?: (v: Visage, c: string) => string;
  readonly devant?: (v: Visage, c: string) => string;
}

const REFLET = 'fill="#fff" opacity=".14"';

function disque(x: number, y: number, r: number, c: string): string {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
}

/** Calotte qui épouse le crâne et s'arrête à la hauteur donnée sur les tempes. */
function calotte(v: Visage, c: string, front: number, tempe: number, gonfle = 7): string {
  const t = v.tempes + gonfle;
  const y = v.haut + tempe;
  return `<path d="M${CX - t} ${y} C${CX - t} ${v.haut - 14} ${CX - t * 0.6} ${v.haut - gonfle - 9} ${CX} ${v.haut - gonfle - 9} C${CX + t * 0.6} ${v.haut - gonfle - 9} ${CX + t} ${v.haut - 14} ${CX + t} ${y} L${CX + t - 14} ${y} Q${CX + t - 18} ${v.haut + front + 4} ${CX + t * 0.5} ${v.haut + front} L${CX - t * 0.5} ${v.haut + front} Q${CX - t + 18} ${v.haut + front + 4} ${CX - t + 14} ${y}Z" fill="${c}"/>`;
}

const COUPES: Record<Cheveux, Coupe> = {
  rases: {},
  courts: {
    devant: (v, c) => {
      const t = v.tempes + 6;
      const h = v.haut;
      return `<path d="M${CX - t} ${h + 66} C${CX - t - 8} ${h - 2} ${CX - 40} ${h - 24} ${CX + 6} ${h - 22} C${CX + 52} ${h - 22} ${CX + t + 8} ${h + 8} ${CX + t} ${h + 66} L${CX + t - 13} ${h + 62} Q${CX + t - 12} ${h + 34} ${CX + t - 26} ${h + 26} Q${CX + 6} ${h + 40} ${CX - t + 30} ${h + 22} Q${CX - t + 13} ${h + 34} ${CX - t + 13} ${h + 62}Z" fill="${c}"/>
        <path d="M${CX - t + 16} ${h + 14} Q${CX - 20} ${h - 14} ${CX + 24} ${h - 12} Q${CX - 14} ${h} ${CX - t + 16} ${h + 14}Z" ${REFLET}/>`;
    },
  },
  gomines: {
    devant: (v, c) => {
      const t = v.tempes + 5;
      const h = v.haut;
      return `<path d="M${CX - t} ${h + 58} C${CX - t - 6} ${h + 8} ${CX - t + 10} ${h - 26} ${CX + 12} ${h - 30} C${CX + t} ${h - 30} ${CX + t + 14} ${h + 6} ${CX + t} ${h + 58} L${CX + t - 10} ${h + 54} L${CX + t - 16} ${h + 24} Q${CX} ${h + 6} ${CX - t + 16} ${h + 28} L${CX - t + 10} ${h + 54}Z" fill="${c}"/>
        <path d="M${CX - t + 18} ${h + 12} Q${CX - 10} ${h - 20} ${CX + t - 10} ${h - 12} M${CX - t + 26} ${h + 16} Q${CX} ${h - 8} ${CX + t - 6} ${h + 2}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".28"/>`;
    },
  },
  chignon: {
    derriere: (v, c) => disque(CX, v.haut - 24, 30, c),
    devant: (v, c) =>
      calotte(v, c, 20, 66, 4) +
      `<path d="M${CX - 40} ${v.haut + 4} Q${CX} ${v.haut - 16} ${CX + 26} ${v.haut - 6}" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".2"/>`,
  },
  carre: {
    derriere: (v, c) =>
      `<path d="M${CX - v.tempes - 20} ${v.bas - 18} C${CX - v.tempes - 32} ${v.haut - 30} ${CX + v.tempes + 32} ${v.haut - 30} ${CX + v.tempes + 20} ${v.bas - 18} Q${CX} ${v.bas + 6} ${CX - v.tempes - 20} ${v.bas - 18}Z" fill="${c}"/>`,
    devant: (v, c) => {
      const y = yeuxY(v) - 21;
      const t = v.tempes + 14;
      return `<path d="M${CX - t} ${y + 74} C${CX - t - 12} ${v.haut - 20} ${CX - 50} ${v.haut - 24} ${CX} ${v.haut - 24} C${CX + 50} ${v.haut - 24} ${CX + t + 12} ${v.haut - 20} ${CX + t} ${y + 74} L${CX + v.tempes - 7} ${y + 66} L${CX + v.tempes - 8} ${y - 4} H${CX - v.tempes + 8} L${CX - v.tempes + 7} ${y + 66}Z" fill="${c}"/>
        <path d="M${CX - 44} ${v.haut + 8} Q${CX - 10} ${v.haut - 12} ${CX + 36} ${v.haut - 4} L${CX + 34} ${v.haut + 6} Q${CX - 6} ${v.haut} ${CX - 42} ${v.haut + 18}Z" ${REFLET}/>`;
    },
  },
  longs: {
    derriere: (v, c) =>
      `<path d="M${CX - v.tempes - 26} 330 C${CX - v.tempes - 46} ${v.haut - 30} ${CX + v.tempes + 46} ${v.haut - 30} ${CX + v.tempes + 26} 330Z" fill="${c}"/>`,
    devant: (v, c) => {
      const h = v.haut;
      const t = v.tempes + 10;
      return `<path d="M${CX + 10} ${h - 20} C${CX - 60} ${h - 24} ${CX - t - 14} ${h + 24} ${CX - t - 2} ${v.bas - 24} L${CX - t + 12} ${v.bas - 40} C${CX - t + 6} ${h + 70} ${CX - 40} ${h + 40} ${CX + 10} ${h + 8} C${CX + 44} ${h + 34} ${CX + t - 8} ${h + 64} ${CX + t - 10} ${v.bas - 40} L${CX + t + 2} ${v.bas - 24} C${CX + t + 14} ${h + 24} ${CX + 70} ${h - 22} ${CX + 10} ${h - 20}Z" fill="${c}"/>
        <path d="M${CX - 6} ${h - 10} Q${CX - 48} ${h} ${CX - t + 8} ${h + 60} Q${CX - 34} ${h + 18} ${CX - 6} ${h - 10}Z" ${REFLET}/>`;
    },
  },
  frises: {
    derriere: (v, c) => {
      const y = v.haut + 22;
      const r = v.tempes + 22;
      return Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI * (0.88 + (i / 12) * 1.24);
        return disque(CX + Math.cos(a) * r, y + 18 + Math.sin(a) * (r * 0.8), 25, c);
      }).join('');
    },
    devant: (v, c) =>
      [-46, -24, 0, 24, 46]
        .map((x) => disque(CX + x, v.haut + 4 + Math.abs(x) * 0.22, 21, c))
        .join('') +
      [-50, -20, 14]
        .map((x) => `<circle cx="${CX + x}" cy="${v.haut - 14}" r="7" ${REFLET}/>`)
        .join(''),
  },
  epis: {
    devant: (v, c) => {
      const h = v.haut;
      const t = v.tempes + 4;
      return `<path d="M${CX - t} ${h + 62} L${CX - t - 22} ${h + 28} L${CX - t - 2} ${h + 22} L${CX - t - 14} ${h - 14} L${CX - 40} ${h - 4} L${CX - 38} ${h - 46} L${CX - 8} ${h - 18} L${CX + 12} ${h - 56} L${CX + 28} ${h - 16} L${CX + 58} ${h - 36} L${CX + 52} ${h + 2} L${CX + t + 22} ${h - 4} L${CX + t} ${h + 26} L${CX + t + 18} ${h + 44} L${CX + t} ${h + 62} L${CX + t - 12} ${h + 34} L${CX + 34} ${h + 22} L${CX + 20} ${h + 40} L${CX + 2} ${h + 20} L${CX - 20} ${h + 38} L${CX - 34} ${h + 20} L${CX - t + 12} ${h + 36}Z" fill="${c}"/>
        <path d="M${CX - 34} ${h - 30} L${CX - 14} ${h - 10} L${CX - 40} ${h + 6}Z M${CX + 12} ${h - 42} L${CX + 20} ${h - 8} L${CX} ${h - 4}Z" ${REFLET}/>`;
    },
  },
  couronne: {
    derriere: (v, c) =>
      [-1, 1]
        .map(
          (s) =>
            disque(CX + s * (v.tempes + 1), yeuxY(v) - 16, 19, c) +
            disque(CX + s * (v.tempes + 3), yeuxY(v) + 8, 17, c),
        )
        .join(''),
  },
  raie: {
    devant: (v, c) => {
      const h = v.haut;
      const t = v.tempes + 5;
      return `<path d="M${CX - t} ${h + 64} C${CX - t - 6} ${h + 10} ${CX - 60} ${h - 12} ${CX - 30} ${h - 12} C${CX} ${h - 28} ${CX + t + 14} ${h - 20} ${CX + t} ${h + 64} L${CX + t - 11} ${h + 58} C${CX + t - 8} ${h + 34} ${CX + 40} ${h + 30} ${CX - 30} ${h - 6} Q${CX - t + 14} ${h + 22} ${CX - t + 11} ${h + 58}Z" fill="${c}"/>
        <path d="M${CX - 20} ${h - 8} Q${CX + 30} ${h - 18} ${CX + 52} ${h + 12} Q${CX + 20} ${h - 2} ${CX - 20} ${h - 8}Z" ${REFLET}/>`;
    },
  },
  queue: {
    derriere: (v, c) =>
      `<path d="M${CX + 20} ${v.haut - 8} C${CX + 90} ${v.haut - 60} ${CX + 128} ${v.haut + 30} ${CX + 96} ${v.haut + 118} C${CX + 100} ${v.haut + 60} ${CX + 70} ${v.haut + 20} ${CX + 30} ${v.haut + 20}Z" fill="${c}"/>`,
    devant: (v, c) => calotte(v, c, 18, 60, 4),
  },
};

export function cheveuxDerriere(h: Humain): string {
  return COUPES[h.cheveux].derriere?.(h.visage, h.couleurCheveux) ?? '';
}

export function cheveuxDevant(h: Humain): string {
  return COUPES[h.cheveux].devant?.(h.visage, h.couleurCheveux) ?? '';
}
