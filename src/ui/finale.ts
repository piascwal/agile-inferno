import type { Partie } from '../jeu/etat';
import { dossierCourant } from '../jeu/partie';
import { ajuste } from './ajustement';
import { enTeteDe } from './bureau';
import { ecoute } from './clavier';
import type { Contexte } from './contexte';
import { el, tous } from './dom';

/** Dernier étage : signer, ou prendre l'escalier. */
export function proposeLeTrone(ctx: Contexte, zone: HTMLElement, p: Partie): Promise<number> {
  const d = dossierCourant(p);
  const vue = el(`<section class="tour"><article class="dossier vivant" data-qui="${d.qui}">
      <div class="feuille">${enTeteDe(d)}</div>
      <div class="reponses">${d.choix.map((c, i) => `<button class="reponse" data-i="${i}"><b>${c.texte}</b></button>`).join('')}</div>
    </article></section>`);
  zone.replaceChildren(vue);
  ajuste(vue);
  ctx.son('danger');
  return new Promise((resolve) => {
    const boutons = tous(vue, '.reponse');
    const tranche = (i: number): void => {
      detache();
      ctx.son('frappe');
      resolve(i);
    };
    const detache = ecoute((action, rang) => {
      if (action !== 'choix') return false;
      if (rang < boutons.length) tranche(rang);
      return true;
    });
    boutons.forEach((b, i) => b.addEventListener('click', () => tranche(i), { once: true }));
  });
}
