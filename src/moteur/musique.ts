/** Accords de bossa d'ascenseur : fondamentale puis notes, en demi-tons depuis do. */
const ACCORDS: readonly (readonly [number, readonly number[]])[] = [
  [0, [4, 7, 11, 14]],
  [9, [12, 16, 19, 23]],
  [2, [5, 9, 12, 16]],
  [7, [5, 11, 14, 17]],
];
const MELODIE = [
  16,
  null,
  14,
  null,
  null,
  11,
  12,
  null,
  14,
  null,
  null,
  9,
  null,
  7,
  null,
  null,
] as const;
const PAS_PAR_ACCORD = 8;
const AVANCE = 0.25;
const DO_GRAVE = 130.81;

/** La musique d'ascenseur ne s'arrête jamais. Elle se désaccorde à mesure qu'on descend. */
export class Musique {
  private readonly bus: GainNode;
  private readonly filtre: BiquadFilterNode;
  private minuteur: ReturnType<typeof setInterval> | undefined;
  private pas = 0;
  private prochain = 0;
  private etage = 1;

  constructor(
    private readonly c: AudioContext,
    sortie: AudioNode,
  ) {
    this.bus = c.createGain();
    this.bus.gain.value = 0;
    this.filtre = c.createBiquadFilter();
    this.filtre.type = 'lowpass';
    this.bus.connect(this.filtre).connect(sortie);
  }

  joue(etage: number): void {
    this.etage = etage;
    const t = this.c.currentTime;
    this.filtre.frequency.setTargetAtTime(2600 - etage * 190, t, 0.6);
    this.bus.gain.setTargetAtTime(0.32, t, 0.5);
    if (this.minuteur) return;
    this.prochain = t + 0.1;
    this.minuteur = setInterval(() => this.programme(), 80);
  }

  arrete(): void {
    clearInterval(this.minuteur);
    this.minuteur = undefined;
    this.bus.gain.setTargetAtTime(0, this.c.currentTime, 0.2);
  }

  private programme(): void {
    const croche = 0.25 + this.etage * 0.012;
    if (this.prochain < this.c.currentTime) this.prochain = this.c.currentTime + 0.05;
    while (this.prochain < this.c.currentTime + AVANCE) {
      this.temps(this.pas++, this.prochain);
      this.prochain += croche;
    }
  }

  private temps(pas: number, t: number): void {
    const accord = ACCORDS[Math.floor(pas / PAS_PAR_ACCORD) % ACCORDS.length];
    if (!accord) return;
    const [basse, notes] = accord;
    const i = pas % PAS_PAR_ACCORD;
    if (i === 0 || i === 3 || i === 4) this.son(basse - 12, t, 0.5, 0.3, 'triangle');
    if (i === 1 || i === 4 || i === 6)
      for (const n of notes) this.son(n, t, 0.34, 0.055, 'triangle');
    const chant = MELODIE[pas % MELODIE.length];
    if (chant != null && Math.floor(pas / 32) % 2 === 0) this.son(chant + 12, t, 0.7, 0.08, 'sine');
  }

  private son(
    demiTon: number,
    t: number,
    duree: number,
    volume: number,
    type: OscillatorType,
  ): void {
    const osc = this.c.createOscillator();
    const gain = this.c.createGain();
    osc.type = type;
    osc.frequency.value = DO_GRAVE * 2 ** ((demiTon - this.etage * 0.5) / 12);
    osc.detune.value = (Math.random() - 0.5) * this.etage * 9;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duree);
    osc.connect(gain).connect(this.bus);
    osc.start(t);
    osc.stop(t + duree + 0.02);
  }
}
