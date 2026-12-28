import type { Humain } from '../../ui/portraits/types';

export const PEAUX = {
  pale: '#f2c9ac',
  rose: '#f0b090',
  dore: '#d9965f',
  brun: '#a8653c',
  ebene: '#74412a',
  gris: '#c9c4b8',
  braise: '#d93a26',
} as const;

export function humain(h: Omit<Humain, 'genre'>): Humain {
  return { genre: 'humain', ...h };
}
