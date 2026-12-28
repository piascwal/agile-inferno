import { Audio, type Son } from '../moteur/audio';
import { ecris, lis } from '../moteur/stockage';

export interface Preferences {
  sons: boolean;
  musique: boolean;
  vibrations: boolean;
  urgences: boolean;
}

const CLE = 'agile-inferno-preferences';

/** Ce que partagent tous les écrans : le son, les vibrations, la pause. */
export class Contexte {
  readonly audio = new Audio();
  readonly preferences: Preferences = lis<Preferences>(CLE, {
    sons: true,
    musique: true,
    vibrations: true,
    urgences: true,
  });
  /** Vrai quand un panneau est ouvert ou que l'appli n'est plus au premier plan. */
  enPause = false;

  constructor() {
    this.audio.regle(this.preferences);
  }

  regle(cle: keyof Preferences, valeur: boolean): void {
    this.preferences[cle] = valeur;
    ecris(CLE, this.preferences);
    this.audio.regle(this.preferences);
  }

  son(son: Son, force?: number): void {
    this.audio.joue(son, force);
  }

  vibre(motif: number | number[]): void {
    if (this.preferences.vibrations && 'vibrate' in navigator) navigator.vibrate(motif);
  }
}
