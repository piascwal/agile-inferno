import { test } from 'vitest';
import { FINS } from '../src/jeu/fins';
import { RECRUES } from '../src/jeu/recrues';
import { EXPERT, HASARDEUX, NORMAL, joue } from './joueurs';

const PARTIES = 1200;

test('équilibrage', () => {
  const toutes = RECRUES.map((r) => r.id);
  for (const [nom, joueur, dispo] of [
    ['au hasard', HASARDEUX, undefined],
    ['normal', NORMAL, undefined],
    ['expert', EXPERT, undefined],
    ['expert, tout débloqué', EXPERT, toutes],
  ] as const) {
    const parties = Array.from({ length: PARTIES }, (_, g) => joue(joueur, g, dispo));
    const gagnees = parties.filter((p) => p.fin && FINS[p.fin].victoire).length;
    const etages = parties.map((p) => p.etage).sort((a, b) => a - b);
    const causes = { equipe: 0, code: 0, direction: 0 };
    for (const p of parties) if (p.coupDeGrace) causes[p.coupDeGrace.jauge]++;
    console.log(
      nom,
      `victoires ${((gagnees / PARTIES) * 100).toFixed(1)} %`,
      `étage médian ${etages[PARTIES / 2]}`,
      `quartiles ${etages[PARTIES / 4]}-${etages[(PARTIES * 3) / 4]}`,
      causes,
      `ignorés ${(parties.reduce((t, p) => t + p.ignores, 0) / PARTIES).toFixed(1)}`,
      `partis ${(parties.reduce((t, p) => t + p.partis.length, 0) / PARTIES).toFixed(1)}`,
      `dénoncés ${(parties.reduce((t, p) => t + p.denonciations, 0) / PARTIES).toFixed(1)}`,
    );
  }
}, 60_000);
