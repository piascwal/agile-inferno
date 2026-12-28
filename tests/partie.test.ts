import { describe, expect, it } from 'vitest';
import { FINS } from '../src/jeu/fins';
import { applique, effetsReels } from '../src/jeu/jauges';
import {
  candidats,
  carteCourante,
  chancesDeLivraison,
  commence,
  decide,
  descend,
  livre,
  teste,
  type Partie,
} from '../src/jeu/partie';
import { RECRUES } from '../src/jeu/recrues';
import { REGLAGES } from '../src/jeu/reglages';
import { creeAlea } from '../src/moteur/hasard';
import { HASARDEUX, joue } from './joueurs';

const alea = creeAlea(1);
const toutes = RECRUES.map((r) => r.id);
const neuve = (): Partie => commence({ disponibles: toutes }, creeAlea(3));

describe('décisions', () => {
  it('commence la première partie par Régis', () => {
    const p = commence({ disponibles: [], premiereFois: true }, alea);
    expect(carteCourante(p).qui).toBe('regis');
  });

  it('applique exactement les effets annoncés', () => {
    const p = commence({ disponibles: [], premiereFois: true }, alea);
    const s = decide(p, 'droite', alea);
    expect(s.partie.jauges).toEqual(applique(p.jauges, s.effets));
    expect(s.partie.rang).toBe(1);
  });

  it('retrouve la conséquence semée au bon moment', () => {
    let p: Partie = { ...neuve(), pioche: ['rust', 'daily', 'doc', 'npm', 'merge', 'noel'] };
    p = { ...p, jauges: { equipe: 100, code: 100, direction: 100 } };
    for (let i = 0; i < 5; i++) p = decide(p, i === 0 ? 'gauche' : 'droite', alea).partie;
    expect(p.pioche[5]).toBe('suite-rust');
  });

  it('termine quand une jauge se vide, et nomme le coup de grâce', () => {
    const p: Partie = {
      ...neuve(),
      pioche: ['badge'],
      jauges: { equipe: 50, code: 50, direction: 3 },
    };
    const { partie } = decide(p, 'gauche', alea);
    expect(partie.fin).toBe('powerpoint');
    expect(partie.coupDeGrace).toEqual({ jauge: 'direction', cause: 'Lire d’abord' });
  });

  it('sacrifie le stagiaire à la place du joueur, une seule fois', () => {
    const p: Partie = {
      ...neuve(),
      pioche: ['badge', 'badge'],
      equipe: ['kevin'],
      jauges: { equipe: 50, code: 50, direction: 3 },
    };
    const s = decide(p, 'gauche', alea);
    expect(s.fusible).toBe('kevin');
    expect(s.partie.jauges.direction).toBe(REGLAGES.sursis);
    expect(s.partie.equipe).toEqual([]);
  });
});

describe('jauges', () => {
  it('alourdit les pertes avec la profondeur, jamais les gains', () => {
    const e = { equipe: 10, code: -10 };
    expect(effetsReels(e, 9, []).equipe).toBe(10);
    expect(effetsReels(e, 9, []).code).toBeLessThan(effetsReels(e, 1, []).code ?? 0);
  });

  it('laisse Ingrid amortir la perte de code', () => {
    const e = { code: -20 };
    expect(effetsReels(e, 1, ['ingrid']).code).toBeGreaterThan(effetsReels(e, 1, []).code ?? 0);
  });
});

describe('mise en prod', () => {
  it('gagne en sûreté quand on teste', () => {
    const p: Partie = { ...neuve(), phase: 'livraison' };
    expect(chancesDeLivraison(teste(p).partie)).toBeGreaterThan(chancesDeLivraison(p));
  });

  it('réussit si et seulement si le tirage passe sous les chances', () => {
    const p: Partie = { ...neuve(), phase: 'livraison' };
    for (const t of [0, 0.3, 0.6, 0.99]) {
      const l = livre(p, () => t);
      expect(l.reussie).toBe(t * 100 < chancesDeLivraison(p));
      expect(l.partie.phase).toBe('recrutement');
    }
  });

  it('ne propose que des recrues débloquées et absentes de l’équipe', () => {
    const p: Partie = { ...neuve(), disponibles: ['kevin', 'karim'], equipe: ['kevin'] };
    expect(candidats(p, alea)).toEqual(['karim']);
  });

  it('ne tue jamais pendant la descente', () => {
    const p: Partie = {
      ...neuve(),
      jauges: { equipe: 2, code: 50, direction: 50 },
      equipe: ['theo'],
    };
    expect(descend(p, undefined, alea).partie.jauges.equipe).toBeGreaterThan(0);
  });
});

describe('fins', () => {
  const finale = (equipe: number): Partie => ({
    ...neuve(),
    phase: 'finale',
    jauges: { equipe, code: 50, direction: 50 },
  });

  it('distingue le trône, l’escalier et la mutinerie', () => {
    expect(decide(finale(20), 'droite', alea).partie.fin).toBe('trone');
    expect(decide(finale(20), 'gauche', alea).partie.fin).toBe('escalier');
    expect(decide(finale(90), 'gauche', alea).partie.fin).toBe('mutinerie');
  });

  it('mène toujours une partie à son terme', () => {
    for (let g = 0; g < 400; g++) {
      const p = joue(HASARDEUX, g, toutes);
      expect(p.fin && FINS[p.fin]).toBeDefined();
    }
  });
});
