import { describe, expect, it } from 'vitest';
import { CARTES_PAR_ETAGE, SUITES, TOUTES_LES_CARTES } from '../src/jeu/cartes';
import { REGLAGES } from '../src/jeu/reglages';
import { RECRUES } from '../src/jeu/recrues';
import type { Choix } from '../src/jeu/types';

/** Trois secondes pour lire une carte : au-delà, on coupe. */
const LONGUEURS = { carte: 85, choix: 26, replique: 48 } as const;

const choix: Choix[] = TOUTES_LES_CARTES.flatMap((c) => [c.gauche, c.droite]);

describe('textes', () => {
  it.each(TOUTES_LES_CARTES.map((c) => [c.id, c.texte] as const))(
    'carte courte : %s',
    (_, texte) => {
      expect(texte.length).toBeLessThanOrEqual(LONGUEURS.carte);
    },
  );

  it.each(choix.map((c) => [c.texte, c] as const))('choix et chute courts : %s', (_, c) => {
    expect(c.texte.length).toBeLessThanOrEqual(LONGUEURS.choix);
    expect(c.replique.length).toBeLessThanOrEqual(LONGUEURS.replique);
    expect(c.siPerdu?.replique.length ?? 0).toBeLessThanOrEqual(LONGUEURS.replique);
  });
});

describe('cartes', () => {
  it('ont des identifiants uniques', () => {
    const ids = TOUTES_LES_CARTES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('couvrent chaque étage', () => {
    expect(CARTES_PAR_ETAGE).toHaveLength(REGLAGES.etages);
    for (const theme of CARTES_PAR_ETAGE) {
      expect(theme.length).toBeGreaterThan(REGLAGES.cartesDuTheme);
    }
  });

  it('relient chaque conséquence à une décision, et inversement', () => {
    const semees = choix.flatMap((c) => (c.suite ? [c.suite.id] : []));
    expect(semees.sort()).toEqual(SUITES.map((c) => c.id).sort());
  });

  it('donnent une carte à chaque recrue', () => {
    const avec = TOUTES_LES_CARTES.flatMap((c) => (c.recrue ? [c.recrue] : []));
    expect(avec.sort()).toEqual(RECRUES.map((r) => r.id).sort());
  });
});
