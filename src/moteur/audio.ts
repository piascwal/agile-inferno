import { Musique } from './musique';

export type Son =
  | 'ding'
  | 'glisse'
  | 'frappe'
  | 'gain'
  | 'perte'
  | 'danger'
  | 'tic'
  | 'portes'
  | 'succes'
  | 'echec'
  | 'fin'
  | 'recrue'
  | 'touche';

export interface Options {
  sons: boolean;
  musique: boolean;
}

/** Tous les sons sont synthétisés : aucun fichier à charger. */
export class Audio {
  private contexte: AudioContext | undefined;
  private sortie: GainNode | undefined;
  private musique: Musique | undefined;
  private etage = 0;
  private options: Options = { sons: true, musique: true };

  /** À appeler sur un geste : les navigateurs refusent le son avant. */
  reveille(): void {
    if (!this.contexte) {
      this.contexte = new AudioContext();
      this.sortie = this.contexte.createGain();
      this.sortie.gain.value = 0.5;
      const limite = this.contexte.createDynamicsCompressor();
      this.sortie.connect(limite).connect(this.contexte.destination);
      this.musique = new Musique(this.contexte, this.sortie);
      this.accordeMusique();
    }
    void this.contexte.resume();
  }

  endort(): void {
    void this.contexte?.suspend();
  }

  regle(options: Options): void {
    this.options = { ...options };
    this.accordeMusique();
  }

  ambiance(etage: number): void {
    this.etage = etage;
    this.accordeMusique();
  }

  private accordeMusique(): void {
    if (this.options.musique && this.etage > 0) this.musique?.joue(this.etage);
    else this.musique?.arrete();
  }

  joue(son: Son, force = 1): void {
    if (!this.options.sons || !this.contexte || this.contexte.state !== 'running') return;
    SONS[son](this, force);
  }

  note(
    f: number,
    duree: number,
    volume: number,
    type: OscillatorType = 'sine',
    delai = 0,
    vers = f,
  ): void {
    const { contexte: c, sortie } = this;
    if (!c || !sortie) return;
    const t = c.currentTime + delai;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, vers), t + duree);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    osc.connect(gain).connect(sortie);
    osc.start(t);
    osc.stop(t + duree + 0.02);
  }

  souffle(duree: number, volume: number, de: number, a: number, delai = 0): void {
    const { contexte: c, sortie } = this;
    if (!c || !sortie) return;
    const t = c.currentTime + delai;
    const tampon = c.createBuffer(1, Math.ceil(c.sampleRate * duree), c.sampleRate);
    const donnees = tampon.getChannelData(0);
    for (let i = 0; i < donnees.length; i++) donnees[i] = Math.random() * 2 - 1;
    const source = c.createBufferSource();
    source.buffer = tampon;
    const filtre = c.createBiquadFilter();
    filtre.type = 'bandpass';
    filtre.Q.value = 0.8;
    filtre.frequency.setValueAtTime(de, t);
    filtre.frequency.exponentialRampToValueAtTime(a, t + duree);
    const gain = c.createGain();
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    source.connect(filtre).connect(gain).connect(sortie);
    source.start(t);
  }
}

const SONS: Record<Son, (a: Audio, force: number) => void> = {
  ding: (a) => {
    a.note(1318, 1.4, 0.22);
    a.note(1046, 1.8, 0.2, 'sine', 0.28);
    a.note(2637, 0.5, 0.05);
  },
  glisse: (a) => a.souffle(0.18, 0.3, 700, 2600),
  frappe: (a) => {
    a.note(150, 0.2, 0.7, 'sine', 0, 42);
    a.souffle(0.08, 0.35, 1800, 300);
  },
  gain: (a, n) => a.note(520 + n * 130, 0.2, 0.13, 'triangle', n * 0.07, 780 + n * 130),
  perte: (a, n) => a.note(260 - n * 30, 0.26, 0.17, 'triangle', n * 0.07, 130),
  danger: (a) => {
    a.note(68, 0.22, 0.6, 'sine', 0, 44);
    a.note(68, 0.22, 0.45, 'sine', 0.22, 44);
  },
  tic: (a, f) => a.note(900 + f * 500, 0.04, 0.12, 'square'),
  portes: (a) => {
    a.souffle(0.5, 0.35, 240, 90);
    a.note(90, 0.25, 0.5, 'sine', 0.42, 38);
  },
  succes: (a) =>
    [523, 659, 784, 1046].forEach((f, i) => a.note(f, 0.42, 0.18, 'triangle', i * 0.08)),
  echec: (a) => {
    [392, 370, 349, 262].forEach((f, i) => a.note(f, 0.36, 0.14, 'sawtooth', i * 0.17, f * 0.94));
    a.note(110, 0.7, 0.5, 'sine', 0, 32);
  },
  fin: (a) => {
    a.note(196, 2.4, 0.22, 'sawtooth', 0, 46);
    a.note(98, 2.6, 0.4, 'sine', 0, 30);
    a.souffle(1.8, 0.25, 900, 80);
  },
  recrue: (a) => [659, 880].forEach((f, i) => a.note(f, 0.3, 0.16, 'triangle', i * 0.1)),
  touche: (a) => a.note(420, 0.06, 0.16, 'triangle', 0, 300),
};
