import { describe, expect, it } from 'vitest';
import {
  appelCourant,
  decroche,
  enAttente,
  passeLeTemps,
  quitte,
  repondMessage,
} from '../src/jeu/chlack';
import { subis } from '../src/jeu/consequences';
import { humeur } from '../src/jeu/equipe';
import type { Partie } from '../src/jeu/etat';
import { FINS } from '../src/jeu/fins';
import { agit, gestesPossibles } from '../src/jeu/gestes';
import { applique, effetsReels } from '../src/jeu/jauges';
import {
  avance,
  commence,
  dossierCourant,
  effetsAffiches,
  laisseFiler,
  repond,
  reponses,
} from '../src/jeu/partie';
import { RECRUES } from '../src/jeu/recrues';
import { REGLAGES } from '../src/jeu/reglages';
import { candidats, chancesDeLivraison, descend, livre, nuitBlanche } from '../src/jeu/soir';
import { creeAlea } from '../src/moteur/hasard';
import { HASARDEUX, NORMAL, joue } from './joueurs';

const alea = creeAlea(1);
const toutes = RECRUES.map((r) => r.id);
const neuve = (graine = 3): Partie => commence({ disponibles: toutes }, creeAlea(graine));
const debutante = (): Partie => commence({ disponibles: toutes, premiereFois: true }, creeAlea(3));
const collegue = (p: Partie) => {
  const c = p.equipe[1];
  if (!c) throw new Error('Équipe vide');
  return c;
};

describe('dossiers', () => {
  it('ouvre la première partie sans chronomètre', () => {
    const p = debutante();
    expect(dossierCourant(p).id).toBe('bienvenue');
    expect(p.reste).toBeUndefined();
    expect(avance(p).reste).toBe(REGLAGES.temps.premiersPas);
  });

  it('applique exactement les effets annoncés', () => {
    const p = debutante();
    const annonce = effetsAffiches(
      p,
      reponses(p)[1]?.choix ?? { texte: '', effets: {}, resultat: '' },
    );
    const s = repond(p, 1, alea);
    expect(s.effets).toMatchObject(annonce);
    expect(s.partie.jauges).toEqual(applique(p.jauges, s.effets));
    expect(s.partie.repondu).toBe(true);
  });

  it('choisit la pire réponse quand le temps est écoulé', () => {
    const p = debutante();
    const total = (e: object): number =>
      Object.values(e).reduce((a: number, b: number) => a + b, 0);
    const pires = reponses(p).map((r) => total(r.choix.effets));
    expect(total(laisseFiler(p, alea).reponse.choix.effets)).toBe(Math.min(...pires));
  });

  it('propose l’équipe présente quand il faut désigner quelqu’un', () => {
    const p: Partie = { ...neuve(), agenda: [{ id: 'qui-client' }], rang: 0 };
    expect(reponses(p).map((r) => r.qui)).toEqual(p.equipe.map((c) => c.id));
  });

  it('fait craquer un collègue à bout, pas un collègue calme', () => {
    const base: Partie = { ...neuve(), agenda: [{ id: 'qui-client' }], rang: 0 };
    const avec = (nerfs: number): number =>
      repond({ ...base, equipe: base.equipe.map((c) => ({ ...c, nerfs })) }, 0, alea).effets
        .direction ?? 0;
    expect(avec(0)).toBeGreaterThan(0);
    expect(avec(80)).toBeLessThan(0);
  });
});

describe('Chlack', () => {
  const avecMessage = (): Partie => {
    const p: Partie = {
      ...neuve(),
      prevus: [{ genre: 'message', id: 'cafe', rang: 0, dans: 2, de: 'patrice' }],
    };
    return passeLeTemps(p, 3).partie;
  };

  it('reçoit un message puis attend une réponse', () => {
    const p = avecMessage();
    expect(enAttente(p)).toHaveLength(1);
    const s = repondMessage(p, 0, 0);
    expect(enAttente(s.partie)).toHaveLength(0);
    expect(s.partie.chlack[0]?.retour).toBeTruthy();
    expect(s.effets.equipe).toBeGreaterThan(0);
  });

  it('prend le silence pour la pire réponse', () => {
    const s = passeLeTemps(avecMessage(), 999);
    expect(s.partie.chlack[0]?.etat).toBe('ignore');
    expect(s.partie.ignores).toBe(1);
    expect(s.effets.equipe).toBeLessThan(0);
  });

  it('expire les messages en attente quand on part', () => {
    const s = quitte({ ...avecMessage(), phase: 'depart' });
    expect(s.partie.ignores).toBe(1);
    expect(s.partie.phase).toBe('livraison');
  });

  it('fait sonner le téléphone, et répond mal si on ne décroche pas', () => {
    const p: Partie = {
      ...neuve(),
      prevus: [{ genre: 'appel', id: 'appel-prod', rang: 0, dans: 1 }],
    };
    const { partie, evenements } = passeLeTemps(p, 2);
    expect(evenements).toEqual([{ type: 'appel' }]);
    expect(appelCourant(partie).qui).toBe('karim');
    expect(decroche(partie).partie.appel).toBeUndefined();
  });

  it('ramène une vieille décision', () => {
    let p: Partie = {
      ...neuve(),
      agenda: ['rust', 'scope', 'pizzas'].map((id) => ({ id })),
      prevus: [],
    };
    p = { ...p, suites: [{ id: 'suite-rust', dans: 1 }] };
    p = passeLeTemps(avance(p), 5).partie;
    expect(enAttente(p).map((m) => m.id)).toEqual(['suite-rust']);
  });
});

describe('équipe', () => {
  it('se détend avec un café', () => {
    const p = { ...neuve(), equipe: neuve().equipe.map((c) => ({ ...c, nerfs: 60 })) };
    const s = agit(p, 'cafe', collegue(p).id);
    expect(collegue(s.partie).nerfs).toBeLessThan(60);
    expect(s.partie.gestes).toBe(p.gestes - 1);
  });

  it('n’oublie pas une dénonciation', () => {
    const p = neuve();
    const { id } = collegue(p);
    const s = agit(p, 'denonce', id);
    expect(s.effets.direction).toBeGreaterThan(0);
    expect(collegue(s.partie).rancune).toBe(true);
    expect(humeur(collegue(s.partie))).toBe('bout');
    expect(s.partie.vengeances).toEqual([id]);
    expect(gestesPossibles(s.partie, id)).not.toContain('denonce');
  });

  it('perd un collègue au burn-out', () => {
    const p = neuve();
    const { id } = collegue(p);
    const s = subis(p, { effets: {}, nerfs: 100 }, 'essai', id);
    expect(s.evenements).toContainEqual({ type: 'burnout', qui: id });
    expect(s.partie.partis).toEqual([id]);
    expect(s.effets.equipe).toBeLessThan(0);
  });

  it('sacrifie le stagiaire avant toi', () => {
    const p = neuve();
    const s = subis(p, { effets: { code: -100 } }, 'essai', undefined);
    expect(s.evenements).toContainEqual({ type: 'fusible', qui: 'kevin' });
    expect(s.partie.jauges.code).toBe(REGLAGES.sursis);
    const fin = subis(s.partie, { effets: { code: -100 } }, 'essai', undefined);
    expect(fin.partie.phase).toBe('fini');
    expect(fin.partie.coupDeGrace).toEqual({ jauge: 'code', cause: 'essai' });
  });
});

describe('soir et étages', () => {
  it('gagne des chances avec une nuit blanche, aux frais des nerfs', () => {
    const p: Partie = { ...neuve(), phase: 'livraison' };
    const s = nuitBlanche(p, 1).partie;
    expect(chancesDeLivraison(s)).toBeGreaterThan(chancesDeLivraison(p));
    expect(collegue(s).nerfs).toBeGreaterThan(collegue(p).nerfs);
  });

  it('livre selon les chances annoncées', () => {
    const p: Partie = { ...neuve(), phase: 'livraison' };
    expect(livre(p, () => 0).reussie).toBe(true);
    expect(livre(p, () => 0.99).reussie).toBe(false);
  });

  it('ne propose jamais quelqu’un qui est parti', () => {
    const p: Partie = { ...neuve(), partis: ['nadege'] };
    for (let i = 0; i < 20; i++) expect(candidats(p, alea)).not.toContain('nadege');
  });

  it('descend sans jamais tuer et remet les gestes à neuf', () => {
    const p: Partie = { ...neuve(), jauges: { equipe: 1, code: 1, direction: 1 }, gestes: 0 };
    const s = descend(p, 'theo', alea).partie;
    expect(Math.min(...Object.values(s.jauges))).toBeGreaterThan(0);
    expect(s.gestes).toBe(REGLAGES.gestesParJour);
    expect(s.etage).toBe(2);
  });

  it('alourdit les pertes avec la profondeur, jamais les gains', () => {
    expect(effetsReels({ code: -10 }, 9, []).code).toBeLessThan(
      effetsReels({ code: -10 }, 1, []).code ?? 0,
    );
    expect(effetsReels({ code: 10 }, 9, []).code).toBe(10);
  });
});

describe('parties entières', () => {
  it('se terminent toujours', () => {
    for (let g = 0; g < 60; g++) {
      for (const joueur of [HASARDEUX, NORMAL]) {
        const p = joue(joueur, g, toutes);
        expect(p.fin && FINS[p.fin]).toBeTruthy();
      }
    }
  });
});
