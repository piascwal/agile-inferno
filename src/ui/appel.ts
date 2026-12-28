import { appelCourant } from '../jeu/chlack';
import type { Partie } from '../jeu/etat';
import type { Resultat } from '../jeu/partie';
import { ajuste } from './ajustement';
import { ecoute } from './clavier';
import { boutonReponse, enTeteDe, vueResultat } from './bureau';
import type { Contexte } from './contexte';
import { el, trouve } from './dom';
import { lisOuPasse } from './lecture';

const SONNERIE = 900;
const LECTURE = 4200;

/** Un coup de fil : il passe devant tout le reste. */
export class Appel {
  readonly racine = el('<div class="appel-entrant" hidden></div>');
  private detache: (() => void) | undefined;
  private sonnerie = 0;

  constructor(
    private readonly ctx: Contexte,
    private readonly repond: (indice?: number) => void,
  ) {
    this.racine.addEventListener('click', (e) => {
      const bouton = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-i]') : null;
      if (bouton) this.repond(Number(bouton.dataset.i));
    });
  }

  sonne(p: Partie): void {
    const d = appelCourant(p);
    this.racine.replaceChildren(
      el(`<article class="dossier vivant decroche" data-qui="${d.qui}">
          <div class="feuille"><div class="meche"><i></i></div>${enTeteDe(d)}</div>
          <div class="reponses">${d.choix.map((choix, i) => boutonReponse(p, { choix }, i)).join('')}</div>
        </article>`),
    );
    this.racine.hidden = false;
    ajuste(this.racine);
    const vibre = (): void => {
      this.ctx.son('touche');
      this.ctx.vibre([60, 40, 60]);
    };
    vibre();
    this.sonnerie = window.setInterval(() => !this.ctx.enPause && vibre(), SONNERIE);
    this.detache = ecoute((action, rang) => {
      if (action === 'pause') return false;
      if (action === 'choix') {
        this.racine.querySelector<HTMLElement>(`[data-i="${rang}"]`)?.click();
      }
      return true;
    });
  }

  meche(part: number): void {
    this.racine.style.setProperty('--reste', String(Math.max(0, part)));
  }

  /** Montre la suite de la conversation, puis rend l'écran. */
  async raccroche(p: Partie, r: Resultat, tropTard: boolean): Promise<void> {
    this.tais();
    this.racine.replaceChildren(
      el(`<article class="dossier">${vueResultat(appelCourant(p), r, tropTard)}</article>`),
    );
    this.ctx.son('frappe');
    await lisOuPasse(trouve(this.racine, '.dossier'), LECTURE);
    this.racine.hidden = true;
    this.racine.replaceChildren();
  }

  tais(): void {
    clearInterval(this.sonnerie);
    this.detache?.();
    this.detache = undefined;
  }
}
