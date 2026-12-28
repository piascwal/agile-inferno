import { describe, expect, it } from 'vitest';
import { DOSSIERS_PAR_ETAGE, TOUS_LES_DOSSIERS } from '../src/jeu/dossiers';
import { SUITES, PERSONNELS, TOUS_LES_MESSAGES } from '../src/jeu/messages';
import { REGLAGES } from '../src/jeu/reglages';
import { RECRUES } from '../src/jeu/recrues';
import { habille } from '../src/jeu/textes';
import type { Choix } from '../src/jeu/types';

/** Assez long pour être drôle, assez court pour tenir sur un petit téléphone. */
const LONGUEURS = { dossier: 290, reponse: 70, resultat: 130, message: 190, minimum: 60 } as const;

const DECISIONS: Omit<Choix, 'texte'>[] = [
  ...TOUS_LES_DOSSIERS.flatMap((d) => [
    ...d.choix,
    ...(d.designation ? [d.designation.bon, d.designation.mauvais ?? d.designation.bon] : []),
  ]),
  ...TOUS_LES_MESSAGES.flatMap((m) => m.choix),
];

describe('longueur des textes', () => {
  it.each(TOUS_LES_DOSSIERS.map((d) => [d.id, d] as const))('dossier %s', (_, d) => {
    expect(d.texte.length).toBeLessThanOrEqual(LONGUEURS.dossier);
    expect(d.texte.length).toBeGreaterThanOrEqual(LONGUEURS.minimum);
    for (const c of d.choix) expect(c.texte.length).toBeLessThanOrEqual(LONGUEURS.reponse);
  });

  it.each(TOUS_LES_MESSAGES.map((m) => [m.id, m] as const))('message %s', (_, m) => {
    expect(m.texte.length).toBeLessThanOrEqual(LONGUEURS.message);
    for (const c of m.choix) expect(c.texte.length).toBeLessThanOrEqual(LONGUEURS.reponse);
  });

  it('résultats', () => {
    for (const c of DECISIONS)
      expect(c.resultat.length, c.resultat).toBeLessThanOrEqual(LONGUEURS.resultat);
  });
});

describe('contenu', () => {
  it('a des identifiants uniques', () => {
    const ids = TOUS_LES_MESSAGES.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('couvre chaque étage', () => {
    expect(DOSSIERS_PAR_ETAGE).toHaveLength(REGLAGES.etages);
    for (const theme of DOSSIERS_PAR_ETAGE) {
      expect(theme.length).toBeGreaterThan(REGLAGES.dossiersDuTheme);
    }
  });

  it('ne propose jamais de réponse parfaite dans un dossier', () => {
    for (const d of TOUS_LES_DOSSIERS) {
      if (d.id === 'finale') continue;
      for (const c of d.choix) {
        const cout = Object.values(c.effets).some((v) => v < 0) || (c.tous ?? 0) > 0;
        expect(cout || c.attitude !== undefined, `${d.id} : ${c.texte}`).toBe(true);
      }
    }
  });

  it('relie chaque conséquence à une décision, et inversement', () => {
    const semees = DECISIONS.flatMap((c) => (c.suite ? [c.suite.id] : []));
    expect(semees.sort()).toEqual(SUITES.map((m) => m.id).sort());
  });

  it('donne un message à chaque recrue', () => {
    expect(PERSONNELS.map((m) => m.recrue).sort()).toEqual(RECRUES.map((r) => r.id).sort());
  });

  it('accorde et élide les noms', () => {
    expect(habille('Le bureau {de cible}. [Il|Elle] sait.', 'ingrid')).toBe(
      'Le bureau d’Ingrid. Elle sait.',
    );
    expect(habille('{cible} est venu[|e]', 'karim')).toBe('Karim est venu');
  });

  it('ne laisse aucune balise à l’écran', () => {
    const textes = TOUS_LES_MESSAGES.flatMap((m) => [m.texte, ...m.choix.map((c) => c.resultat)]);
    for (const t of [...textes, ...TOUS_LES_DOSSIERS.map((d) => d.texte)]) {
      expect(habille(t, 'chloe')).not.toMatch(/[{}[\]|]/);
    }
  });
});
