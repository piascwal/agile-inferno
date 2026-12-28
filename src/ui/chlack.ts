import { APPARENCES } from '../jeu/apparences';
import { enAttente, reponsesDe, texteDe } from '../jeu/chlack';
import { humeur } from '../jeu/equipe';
import type { MessageRecu, Partie } from '../jeu/etat';
import { effetsAffiches } from '../jeu/partie';
import { PERSONNAGES } from '../jeu/personnages';
import { el, trouve } from './dom';
import { annonce } from './effets';
import { dessinePortrait } from './portraits/portrait';

const DUREE_ECRITURE = 900;

function avatar(p: Partie, m: MessageRecu): string {
  const c = p.equipe.find((e) => e.id === m.de);
  return `<span class="avatar">${dessinePortrait(APPARENCES[m.de], c ? humeur(c) : 'calme')}</span>`;
}

function vueMessage(p: Partie, m: MessageRecu): string {
  const { nom, titre } = PERSONNAGES[m.de];
  const boutons = reponsesDe(m)
    .map(
      (c, i) =>
        `<button class="replique" data-cle="${m.cle}" data-i="${i}"><b>${c.texte}</b><span class="effets">${annonce(effetsAffiches(p, c), c)}</span></button>`,
    )
    .join('');
  return `<li class="fil" data-cle="${m.cle}">
      <header><span class="compte">${avatar(p, m)}</span><b>${nom}</b><small>${titre}</small></header>
      <p class="bulle">${texteDe(m)}</p>
      <div class="suite">${m.etat === 'attente' ? boutons : ''}</div>
    </li>`;
}

function conclusion(m: MessageRecu): string {
  const moi = m.reponse ? `<p class="bulle moi">${m.reponse}</p>` : '';
  return `${moi}<p class="bulle ecrit"><i></i><i></i><i></i></p>`;
}

/** La messagerie : tout le monde écrit en même temps, et le silence compte. */
export class Chlack {
  readonly racine = el(
    '<section class="volet chlack" data-volet="chlack"><h2>#urgences</h2><ul class="fils"></ul></section>',
  );
  private readonly fils = trouve(this.racine, '.fils');
  private readonly etats = new Map<number, MessageRecu['etat']>();

  constructor(repond: (cle: number, indice: number) => void) {
    this.racine.addEventListener('click', (e) => {
      const bouton =
        e.target instanceof Element ? e.target.closest<HTMLElement>('.replique') : null;
      if (bouton) repond(Number(bouton.dataset.cle), Number(bouton.dataset.i));
    });
  }

  montre(p: Partie): void {
    const presents = p.chlack.filter((m) => m.etage === p.etage || m.etat === 'attente');
    for (const m of presents) this.place(p, m);
    for (const fil of [...this.fils.children]) {
      const cle = Number((fil as HTMLElement).dataset.cle);
      if (!presents.some((m) => m.cle === cle)) fil.remove();
    }
    this.racine.classList.toggle('vide', presents.length === 0);
    for (const m of enAttente(p)) {
      this.fil(m.cle)?.style.setProperty('--reste', String(Math.max(0, m.reste / m.duree)));
      this.fil(m.cle)?.classList.toggle('presse', m.reste < m.duree * 0.3);
    }
  }

  private fil(cle: number): HTMLElement | null {
    return this.fils.querySelector<HTMLElement>(`[data-cle="${cle}"].fil`);
  }

  private place(p: Partie, m: MessageRecu): void {
    const avant = this.etats.get(m.cle);
    if (avant === m.etat && this.fil(m.cle)) return;
    this.etats.set(m.cle, m.etat);
    let fil = this.fil(m.cle);
    if (!fil) {
      fil = el(vueMessage(p, m));
      const premierClos = this.fils.querySelector('.clos');
      this.fils.insertBefore(fil, premierClos);
    }
    if (m.etat === 'attente') return;
    fil.classList.add('clos', m.etat);
    const suite = trouve(fil, '.suite');
    suite.replaceChildren(...el(`<div>${conclusion(m)}</div>`).children);
    setTimeout(() => {
      suite.querySelector('.ecrit')?.replaceWith(el(`<p class="bulle">${m.retour ?? ''}</p>`));
    }, DUREE_ECRITURE);
  }

  oublie(): void {
    this.etats.clear();
    this.fils.replaceChildren();
  }

  /** Touche numérotée : répond au message le plus ancien. */
  frappe(rang: number): void {
    this.fils.querySelector<HTMLElement>(`.fil:not(.clos) [data-i="${rang}"]`)?.click();
  }
}
