import { describe, expect, it } from 'vitest';
import { actionPour } from '../src/jeu/commandes';
import type { Partie } from '../src/jeu/etat';
import { commence } from '../src/jeu/partie';
import { VIERGE, cloture, disponibles } from '../src/jeu/progression';
import { RECRUES, RECRUES_DE_DEPART } from '../src/jeu/recrues';
import { creeAlea } from '../src/moteur/hasard';
import { plusRecente } from '../src/moteur/version';

const finie: Partie = {
  ...commence({ disponibles: [] }, creeAlea(1)),
  phase: 'fini',
  etage: 3,
  prime: 900,
};
const perdue: Partie = {
  ...finie,
  fin: 'desertion',
  coupDeGrace: { jauge: 'equipe', cause: 'Rester' },
};

describe('progression', () => {
  it('récompense même une défaite : une recrue et une leçon', () => {
    const { progression, debloque } = cloture(VIERGE, perdue);
    expect(debloque).toBe(RECRUES[RECRUES_DE_DEPART]?.id);
    expect(disponibles(progression)).toHaveLength(RECRUES_DE_DEPART + 1);
    expect(progression.cicatrice).toBe('equipe');
    expect(progression.fins).toEqual(['desertion']);
  });

  it('oublie la leçon après une victoire', () => {
    const avant = cloture(VIERGE, perdue).progression;
    expect(cloture(avant, { ...finie, fin: 'trone' }).progression.cicatrice).toBeUndefined();
  });

  it('ne débloque plus rien quand tout est ouvert', () => {
    const plein = { ...VIERGE, recruesOuvertes: RECRUES.length };
    expect(cloture(plein, perdue).debloque).toBeUndefined();
  });
});

describe('version', () => {
  it('compare des versions et ignore ce qui n’en est pas', () => {
    expect(plusRecente('9.1.0', '9.0.9')).toBe(true);
    expect(plusRecente('9.0.0', '9.0.0')).toBe(false);
    expect(plusRecente('8.9.9', '9.0.0')).toBe(false);
    expect(plusRecente('oups', '9.0.0')).toBe(false);
  });
});

describe('commandes', () => {
  it('relie les touches aux actions, sans tenir compte de la casse', () => {
    expect(actionPour('2')).toBe('choix');
    expect(actionPour('P')).toBe('pause');
    expect(actionPour('z')).toBeUndefined();
  });
});
