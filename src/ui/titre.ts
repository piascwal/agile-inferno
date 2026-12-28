import type { Progression } from '../jeu/progression';
import { ecoute } from './clavier';
import type { Contexte } from './contexte';
import { el, trouve } from './dom';
import { ICONES } from './icones';
import type { Portes } from './portes';

export interface Raccourcis {
  readonly collection: () => void;
  readonly reglages: () => void;
}

/** L'écran titre vit sur les portes entrouvertes. Se résout quand on appelle l'ascenseur. */
export function montreTitre(
  ctx: Contexte,
  portes: Portes,
  progression: Progression,
  raccourcis: Raccourcis,
  etageGarde: number | undefined,
): Promise<'nouvelle' | 'reprise'> {
  const record = progression.meilleurEtage
    ? `<p class="record">Record <b>−${progression.meilleurEtage}</b></p>`
    : '';
  const vue = el(`<div class="titre">
      <h1><span>Agile</span><span>Inferno</span></h1>
      <div class="appel">
        <button class="bouton-appel" data-role="jouer" aria-label="Descendre">${ICONES.descendre}</button>
        <b class="libelle-appel">Descendre</b>
        ${etageGarde ? `<button class="reprendre" data-role="reprendre">Reprendre au <b>−${etageGarde}</b></button>` : record}
      </div>
      <nav class="coins">
        <button class="rond" data-role="collection" aria-label="Trombinoscope">${ICONES.collection}</button>
        <span class="version">v${__VERSION__}</span>
        <button class="rond" data-role="reglages" aria-label="Réglages">${ICONES.reglages}</button>
      </nav>
    </div>`);
  portes.devant.replaceChildren(vue);
  portes.affiche('0');
  void portes.passe('entrouvertes');
  trouve(vue, '[data-role=collection]').addEventListener('click', raccourcis.collection);
  trouve(vue, '[data-role=reglages]').addEventListener('click', raccourcis.reglages);
  return new Promise((resolve) => {
    const joue = (depart: 'nouvelle' | 'reprise') => (): void => {
      detache();
      ctx.audio.reveille();
      ctx.vibre(20);
      resolve(depart);
    };
    const detache = ecoute((action) => {
      if (action !== 'suite') return false;
      joue(etageGarde ? 'reprise' : 'nouvelle')();
      return true;
    });
    trouve(vue, '[data-role=jouer]').addEventListener('click', joue('nouvelle'), { once: true });
    if (etageGarde) trouve(vue, '[data-role=reprendre]').addEventListener('click', joue('reprise'));
  });
}
