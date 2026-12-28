import { APPARENCES, type IdPersonnage } from '../jeu/apparences';
import type { Contexte } from './contexte';
import { el } from './dom';
import { dessinePortrait } from './portraits/portrait';

export interface Notification {
  readonly qui: IdPersonnage;
  readonly titre: string;
  readonly texte: string;
  readonly grave?: boolean;
  readonly ouvre?: () => void;
}

const DUREE = 3400;
const DUREE_PRESSEE = 1500;

/** Une seule à la fois, dans un bandeau réservé : elle ne couvre jamais ce qu'on lit. */
export class Notifications {
  readonly racine = el('<div class="notifications" aria-live="polite"></div>');
  private readonly file: Notification[] = [];
  private enCours = false;
  private minuteur = 0;

  constructor(private readonly ctx: Contexte) {}

  pousse(n: Notification): void {
    this.file.push(n);
    if (!this.enCours) this.suivante();
  }

  private suivante(): void {
    const n = this.file.shift();
    this.enCours = Boolean(n);
    this.racine.parentElement?.classList.toggle('sonne', this.enCours);
    if (!n) {
      this.racine.replaceChildren();
      return;
    }
    const vue = el(`<button class="notification ${n.grave ? 'grave' : ''}">
        <span class="avatar">${dessinePortrait(APPARENCES[n.qui], n.grave ? 'bout' : 'calme')}</span>
        <span class="contenu"><b>${n.titre}</b><span>${n.texte}</span></span></button>`);
    vue.addEventListener('click', () => n.ouvre?.());
    this.racine.replaceChildren(vue);
    this.ctx.son(n.grave ? 'perte' : 'ding');
    this.ctx.vibre(n.grave ? [40, 30, 40] : 15);
    this.minuteur = window.setTimeout(
      () => this.suivante(),
      this.file.length > 0 ? DUREE_PRESSEE : DUREE,
    );
  }

  oublie(): void {
    this.file.length = 0;
    clearTimeout(this.minuteur);
    this.suivante();
  }
}
