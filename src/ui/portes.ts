import { APPARENCES } from '../jeu/apparences';
import { etage as infosEtage } from '../jeu/etages';
import { lisOuPasse } from './lecture';
import type { Contexte } from './contexte';
import { attends, el, mouvementReduit, trouve } from './dom';
import { dessinePortrait } from './portraits/portrait';

type Etat = 'ouvertes' | 'fermees' | 'entrouvertes';

const DUREE = 620;

/** Les portes d'ascenseur : elles ferment chaque étage et servent d'écran titre. */
export class Portes {
  readonly racine = el(`<div class="portes" data-etat="entrouvertes">
      <div class="fente"><div class="guetteur vivant">${dessinePortrait(APPARENCES.lucifer)}</div></div>
      <div class="battant gauche"></div><div class="battant droite"></div>
      <div class="linteau"><span class="led" data-role="led">0</span></div>
      <div class="devant"></div>
    </div>`);
  readonly devant = trouve(this.racine, '.devant');
  private readonly led = trouve(this.racine, '[data-role=led]');

  /** Vrai pendant un changement d'étage : pas de pause possible. */
  enTransit = false;

  constructor(private readonly ctx: Contexte) {}

  affiche(texte: string): void {
    this.led.textContent = texte;
  }

  async passe(etat: Etat): Promise<void> {
    if (this.racine.dataset.etat === etat) return;
    if (etat !== 'entrouvertes') this.ctx.son('portes');
    this.racine.dataset.etat = etat;
    await attends(mouvementReduit() ? 0 : DUREE);
    if (etat === 'fermees') this.ctx.vibre(25);
  }

  /** Descend : les portes sont fermées, le compteur défile, l'étage s'annonce. */
  async descend(numero: number, prepare: () => void): Promise<void> {
    this.enTransit = true;
    await this.passe('fermees');
    this.racine.classList.add('en-route');
    this.devant.replaceChildren();
    prepare();
    await attends(420);
    this.affiche(`-${numero}`);
    this.ctx.son('ding');
    this.racine.classList.remove('en-route');
    const infos = infosEtage(numero);
    this.devant.replaceChildren(
      el(`<div class="annonce-etage"><h2>${infos.cercle}</h2><p>${infos.mot}</p></div>`),
    );
    await lisOuPasse(this.racine, 1700);
    this.devant.replaceChildren();
    await this.passe('ouvertes');
    this.enTransit = false;
  }
}
