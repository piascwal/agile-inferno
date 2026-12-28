import { APPARENCES, type IdPersonnage } from '../jeu/apparences';
import { COMMANDES } from '../jeu/commandes';
import { FINS } from '../jeu/fins';
import { PERSONNAGES } from '../jeu/personnages';
import { disponibles, type Progression } from '../jeu/progression';
import { RECRUES, recrue } from '../jeu/recrues';
import { ecoute } from './clavier';
import type { Contexte, Preferences } from './contexte';
import { el, tous, trouve } from './dom';
import { ICONES } from './icones';
import { dessinePortrait } from './portraits/portrait';
import { pouvoirEnImages } from './recrutement';

const INTERRUPTEURS: readonly (readonly [keyof Preferences, string])[] = [
  ['sons', 'Sons'],
  ['musique', 'Musique d’ascenseur'],
  ['vibrations', 'Vibrations'],
  ['urgences', 'Urgences chronométrées'],
];

/** Ouvre un panneau par-dessus le jeu, qui se met en pause. */
function ouvre(
  ctx: Contexte,
  calque: HTMLElement,
  titre: string,
  corps: string,
): { vue: HTMLElement; ferme: () => void } {
  const vue = el(`<section class="panneau" role="dialog" aria-modal="true" aria-label="${titre}">
      <div class="panneau-boite"><header><h2>${titre}</h2><button class="rond" data-role="fermer" aria-label="Fermer">${ICONES.fermer}</button></header><div class="panneau-corps">${corps}</div></div>
    </section>`);
  calque.replaceChildren(vue);
  ctx.enPause = true;
  ctx.son('touche');
  const ferme = (): void => {
    detache();
    vue.remove();
    ctx.enPause = false;
  };
  const detache = ecoute((action) => {
    if (action === 'pause') ferme();
    return true;
  });
  trouve(vue, '[data-role=fermer]').addEventListener('click', ferme);
  vue.addEventListener('click', (e) => e.target === vue && ferme());
  return { vue, ferme };
}

export interface ActionsReglages {
  readonly abandonne?: () => void;
  readonly efface: () => void;
}

export function ouvreReglages(ctx: Contexte, calque: HTMLElement, actions: ActionsReglages): void {
  const interrupteurs = INTERRUPTEURS.map(
    ([cle, nom]) =>
      `<label class="reglage"><span>${nom}</span><input type="checkbox" data-cle="${cle}" ${ctx.preferences[cle] ? 'checked' : ''}/><i></i></label>`,
  ).join('');
  const commandes = COMMANDES.map(
    (c) => `<tr><th>${c.nom}</th><td><kbd>${c.touchesAffichees}</kbd></td><td>${c.geste}</td></tr>`,
  ).join('');
  const { vue, ferme } = ouvre(
    ctx,
    calque,
    actions.abandonne ? 'Pause' : 'Réglages',
    `
      ${interrupteurs}
      <button class="ligne" data-role="ecran">Plein écran</button>
      ${actions.abandonne ? '<button class="ligne alerte" data-role="abandon">Démissionner</button>' : '<button class="ligne alerte" data-role="efface">Tout effacer</button>'}
      <h3>Commandes</h3><table class="commandes">${commandes}</table>
      <p class="version">v${__VERSION__}</p>`,
  );
  for (const case_ of tous(vue, 'input')) {
    case_.addEventListener('change', () => {
      ctx.regle(case_.dataset.cle as keyof Preferences, (case_ as HTMLInputElement).checked);
      ctx.son('touche');
    });
  }
  const ecran = trouve(vue, '[data-role=ecran]');
  if (!document.fullscreenEnabled) ecran.remove();
  ecran.addEventListener('click', () => {
    const bascule = document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();
    bascule.catch(() => undefined);
  });
  const sensible = trouve(vue, '.alerte');
  const { textContent: libelle } = sensible;
  sensible.addEventListener('click', () => {
    if (sensible.textContent === libelle) {
      sensible.textContent = 'Vraiment ?';
      return;
    }
    ferme();
    (actions.abandonne ?? actions.efface)();
  });
}

export function ouvreRecrue(ctx: Contexte, calque: HTMLElement, id: IdPersonnage): void {
  const r = recrue(id);
  ouvre(
    ctx,
    calque,
    PERSONNAGES[id].nom,
    `<div class="profil"><span class="cadre vivant">${dessinePortrait(APPARENCES[id])}</span>
      <small>${PERSONNAGES[id].titre}</small><q>${r.phrase}</q><em>${r.pouvoir}</em><span class="effets">${pouvoirEnImages(r)}</span></div>`,
  );
}

export function ouvreCollection(ctx: Contexte, calque: HTMLElement, p: Progression): void {
  const ouvertes = disponibles(p);
  const ids = Object.keys(PERSONNAGES) as IdPersonnage[];
  const connu = (id: IdPersonnage): boolean =>
    p.rencontres.includes(id) || (ouvertes.includes(id) && RECRUES.some((r) => r.id === id));
  const collegues = ids
    .map(
      (id) =>
        `<figure class="${connu(id) ? '' : 'inconnu'}"><span class="cadre">${dessinePortrait(APPARENCES[id])}</span><figcaption>${connu(id) ? PERSONNAGES[id].nom : '?'}</figcaption></figure>`,
    )
    .join('');
  const fins = Object.values(FINS)
    .map((f) => {
      const vue = p.fins.includes(f.id);
      return `<li class="${vue ? (f.victoire ? 'victoire' : 'vue') : ''}"><b>${vue ? f.titre : '???'}</b>${vue ? `<span>${f.texte}</span>` : ''}</li>`;
    })
    .join('');
  ouvre(
    ctx,
    calque,
    'Trombinoscope',
    `<div class="trombines">${collegues}</div>
      <h3>Façons de partir <b>${p.fins.length}/${Object.keys(FINS).length}</b></h3><ul class="fins">${fins}</ul>`,
  );
}
