import { APPARENCES, type IdPersonnage } from '../jeu/apparences';
import { PERSONNAGES } from '../jeu/personnages';
import { recrue } from '../jeu/recrues';
import { JAUGES, type Recrue } from '../jeu/types';
import type { Contexte } from './contexte';
import { attends, el, tous } from './dom';
import { pastilles } from './effets';
import { ICONES_JAUGE } from './icones';
import { dessinePortrait } from './portraits/portrait';

/** Le pouvoir en images, complété d'un mot quand les flèches ne suffisent pas. */
export function pouvoirEnImages(r: Recrue): string {
  const prod = r.livraison
    ? `<span class="pastille ${r.livraison > 0 ? 'monte' : 'baisse'}">Prod ${r.livraison > 0 ? '+' : '−'}${Math.abs(r.livraison)} %</span>`
    : '';
  const pertes = JAUGES.map((j) => {
    const facteur = r.pertes?.[j];
    if (facteur === undefined) return '';
    return `<span class="pastille" data-jauge="${j}">${ICONES_JAUGE[j]}Pertes −${Math.round((1 - facteur) * 100)} %</span>`;
  }).join('');
  return (r.parEtage ? pastilles(r.parEtage) : '') + pertes + prod;
}

export function choisitRecrue(
  ctx: Contexte,
  zone: HTMLElement,
  candidats: readonly IdPersonnage[],
): Promise<IdPersonnage> {
  const vue = el(`<section class="tour recrutement">
      <h2>Qui descend avec toi ?</h2>
      <div class="candidats">${candidats
        .map((id, i) => {
          const r = recrue(id);
          const { nom, titre } = PERSONNAGES[id];
          return `<button class="candidat" data-id="${id}" style="--i:${i}">
              <span class="cadre">${dessinePortrait(APPARENCES[id])}</span>
              <span class="fiche"><b>${nom}</b><small>${titre}</small><q>${r.phrase}</q><em>${r.pouvoir}</em><span class="effets">${pouvoirEnImages(r)}</span></span>
            </button>`;
        })
        .join('')}</div>
    </section>`);
  zone.replaceChildren(vue);
  ctx.son('glisse');
  return new Promise((resolve) => {
    for (const bouton of tous(vue, '.candidat')) {
      bouton.addEventListener(
        'click',
        () => {
          if (vue.classList.contains('decidee')) return;
          vue.classList.add('decidee');
          bouton.classList.add('retenu');
          ctx.son('recrue');
          ctx.vibre(20);
          void attends(520).then(() => resolve(bouton.dataset.id as IdPersonnage));
        },
        { once: true },
      );
    }
  });
}
