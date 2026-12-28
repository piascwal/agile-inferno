import { APPARENCES } from '../jeu/apparences';
import { FINS } from '../jeu/fins';
import type { Partie } from '../jeu/etat';
import { PERSONNAGES } from '../jeu/personnages';
import type { Bilan } from '../jeu/progression';
import { REGLAGES } from '../jeu/reglages';
import { ecoute } from './clavier';
import type { Contexte } from './contexte';
import { el, euros, trouve } from './dom';
import { ICONES, ICONES_JAUGE, NOMS_JAUGE } from './icones';
import { dessinePortrait } from './portraits/portrait';
import { dessinePhoenix } from './produit';

export type ApresFin = 'rejouer' | 'titre';

const ADRESSE = 'https://piascwal.github.io/agile-inferno/';

async function partage(bouton: HTMLElement, partie: Partie): Promise<void> {
  const fin = FINS[partie.fin ?? 'reorg'];
  const texte = `Agile Inferno, étage −${partie.etage} : « ${fin.titre} ». ${fin.texte}`;
  try {
    if (navigator.share)
      await navigator.share({ title: 'Agile Inferno', text: texte, url: ADRESSE });
    else {
      await navigator.clipboard.writeText(`${texte} ${ADRESSE}`);
      bouton.classList.add('copie');
    }
  } catch {
    // Partage annulé par le joueur : rien à faire.
  }
}

function cause(partie: Partie): string {
  if (!partie.coupDeGrace) return '';
  const { jauge, cause: geste } = partie.coupDeGrace;
  return `<p class="cause" data-jauge="${jauge}">${ICONES_JAUGE[jauge]}<span><b>${NOMS_JAUGE[jauge]} à zéro</b>Coup de grâce : « ${geste} »</span></p>`;
}

function gains(partie: Partie, bilan: Bilan): string {
  const recrue = bilan.debloque
    ? `<div class="gain"><span class="cadre">${dessinePortrait(APPARENCES[bilan.debloque])}</span><span><small>Nouvelle recrue</small><b>${PERSONNAGES[bilan.debloque].nom}</b></span></div>`
    : '';
  const jauge = partie.coupDeGrace?.jauge;
  const cicatrice = jauge
    ? `<div class="gain cicatrice" data-jauge="${jauge}">${ICONES_JAUGE[jauge]}<span><small>Leçon retenue</small><b>${NOMS_JAUGE[jauge]} +${REGLAGES.cicatrice}</b></span></div>`
    : '';
  return recrue || cicatrice ? `<div class="gains">${recrue}${cicatrice}</div>` : '';
}

export function montreFin(
  ctx: Contexte,
  calque: HTMLElement,
  partie: Partie,
  bilan: Bilan,
): Promise<ApresFin> {
  const fin = FINS[partie.fin ?? 'reorg'];
  const vue = el(`<section class="fin ${fin.victoire ? 'victoire' : 'defaite'}">
      <div class="fin-corps">
        ${fin.victoire ? dessinePhoenix(partie.fonctions, REGLAGES.etages) : ''}
        <h2>${fin.titre}</h2>
        <p class="epitaphe">${fin.texte}</p>
        ${cause(partie)}
        <dl class="chiffres">
          <div><dt>Étage</dt><dd>−${partie.etage}</dd></div>
          <div><dt>Partis</dt><dd>${partie.partis.length}</dd></div>
          <div><dt>Dénoncés</dt><dd>${partie.denonciations}</dd></div>
          <div class="${bilan.record ? 'record' : ''}"><dt>${bilan.record ? 'Record !' : 'Prime brute'}</dt><dd>${euros(partie.prime)}</dd></div>
        </dl>
        ${gains(partie, bilan)}
      </div>
      <div class="fin-actions">
        <button class="rond" data-role="titre" aria-label="Accueil">${ICONES.fermer}</button>
        <button class="choix lancer" data-role="rejouer"><b>Redescendre</b></button>
        <button class="rond" data-role="partager" aria-label="Partager">${ICONES.partager}</button>
      </div>
    </section>`);
  calque.replaceChildren(vue);
  ctx.son(fin.victoire ? 'succes' : 'fin');
  ctx.vibre(fin.victoire ? [30, 40, 30] : [120, 60, 200]);
  return new Promise((resolve) => {
    const part = (choix: ApresFin): void => {
      detache();
      calque.replaceChildren();
      resolve(choix);
    };
    const detache = ecoute((action) => {
      if (action === 'suite') part('rejouer');
      if (action === 'pause') part('titre');
      return true;
    });
    trouve(vue, '[data-role=rejouer]').addEventListener('click', () => part('rejouer'));
    trouve(vue, '[data-role=titre]').addEventListener('click', () => part('titre'));
    const bouton = trouve(vue, '[data-role=partager]');
    bouton.addEventListener('click', () => void partage(bouton, partie));
  });
}
