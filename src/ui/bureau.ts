import { APPARENCES } from '../jeu/apparences';
import { enAttente } from '../jeu/chlack';
import { humeur } from '../jeu/equipe';
import type { Evenement, Partie } from '../jeu/etat';
import {
  dossierCourant,
  effetsAffiches,
  reponses,
  type Reponse,
  type Resultat,
} from '../jeu/partie';
import { PERSONNAGES } from '../jeu/personnages';
import type { Dossier } from '../jeu/types';
import { ajuste } from './ajustement';
import { el, tous, trouve } from './dom';
import { annonce } from './effets';
import { dessinePortrait, dessineSilhouette } from './portraits/portrait';

export interface ActionsBureau {
  readonly repond: (indice: number) => void;
  readonly continue: () => void;
}

export function enTeteDe(d: Dossier): string {
  const { nom, titre } = PERSONNAGES[d.qui];
  return `<div class="visage">${dessinePortrait(APPARENCES[d.qui], 'calme', true)}</div>
    <div class="tete-dossier"><p class="plaque"><b>${nom}</b><span>${titre}</span></p><h2>${d.titre}</h2></div>
    <p class="propos">${d.texte}</p>`;
}

export function boutonReponse(p: Partie, r: Reponse, i: number): string {
  const effets = annonce(effetsAffiches(p, r.choix), r.choix);
  return `<button class="reponse" data-i="${i}"><b>${r.choix.texte}</b><span class="effets">${effets}</span></button>`;
}

function boutonVisage(p: Partie, r: Reponse, i: number): string {
  const c = p.equipe.find((e) => e.id === r.qui);
  if (!c) return '';
  return `<button class="suspect" data-i="${i}" style="--calme:${100 - c.nerfs}" aria-label="${r.choix.texte}">
      ${dessinePortrait(APPARENCES[c.id], humeur(c), true)}<b>${PERSONNAGES[c.id].nom}</b></button>`;
}

export const PHRASES: Readonly<Record<'burnout' | 'depart' | 'fusible', string>> = {
  burnout: 'part en burn-out',
  depart: 'quitte l’équipe',
  fusible: 'a été viré à ta place',
};

export function racontes(evenements: readonly Evenement[]): string[] {
  return evenements.flatMap((e) => {
    if (e.type === 'fonction') return ['Phoenix a une nouvelle fonction'];
    if (e.type === 'burnout' || e.type === 'depart' || e.type === 'fusible')
      return [`${PERSONNAGES[e.qui].nom} ${PHRASES[e.type]}`];
    return [];
  });
}

/** La carte de résultat : ce que tu as dit, puis ce que ça a donné. */
export function vueResultat(d: Dossier, r: Resultat, tropTard: boolean): string {
  const total = Object.values(r.effets).reduce((a, b) => a + b, 0);
  const qui = r.reponse.qui ?? d.qui;
  const annonces = racontes(r.evenements)
    .map((t) => `<p class="annonce">${t}</p>`)
    .join('');
  return `<div class="verdict ${total < 0 ? 'mauvais' : 'bon'}">
      <p class="geste ${tropTard ? 'tard' : ''}">${tropTard ? '<b>Trop tard</b>' : ''}${r.reponse.choix.texte}</p>
      <p class="chute">${r.texte}</p>
      <div class="effets">${annonce(r.effets, r.reponse.choix)}</div>${annonces}
      <div class="temoin">${dessineSilhouette(APPARENCES[qui], total < 0 && r.reponse.qui ? 'bout' : 'calme')}</div>
    </div>`;
}

/** Le volet principal : le dossier du moment. */
export class Bureau {
  readonly racine = el('<section class="volet bureau" data-volet="bureau"></section>');

  constructor(private readonly actions: ActionsBureau) {
    this.racine.addEventListener('click', (e) => {
      const bouton = e.target instanceof Element ? e.target.closest('button') : null;
      if (!bouton || bouton.disabled) return;
      if (bouton.dataset.i !== undefined) this.actions.repond(Number(bouton.dataset.i));
      else this.actions.continue();
    });
  }

  montreDossier(p: Partie): void {
    const d = dossierCourant(p);
    const liste = reponses(p);
    const visages = liste.map((r, i) => (r.qui ? boutonVisage(p, r, i) : '')).join('');
    const phrases = liste.map((r, i) => (r.qui ? '' : boutonReponse(p, r, i))).join('');
    this.racine.replaceChildren(
      el(`<article class="dossier vivant" data-qui="${d.qui}">
          <div class="feuille">${p.duree ? '<div class="meche"><i></i></div>' : ''}${enTeteDe(d)}</div>
          <div class="reponses">${visages ? `<div class="suspects" data-n="${liste.filter((r) => r.qui).length}">${visages}</div>` : ''}${phrases}</div>
        </article>`),
    );
    ajuste(this.racine);
  }

  /** Met à jour les visages à désigner quand l'équipe change sous nos yeux. */
  actualise(p: Partie): void {
    if (p.phase !== 'journee' || p.repondu) return;
    const attendus = reponses(p).flatMap((r) => (r.qui ? [r.qui] : []));
    if (attendus.length > 0 || tous(this.racine, '.suspect').length > 0) this.montreDossier(p);
  }

  meche(part: number): void {
    this.racine.style.setProperty('--reste', String(Math.max(0, part)));
  }

  montreResultat(d: Dossier, r: Resultat, tropTard: boolean, bouton: string): void {
    this.racine.replaceChildren(
      el(`<article class="dossier">${vueResultat(d, r, tropTard)}
          <button class="choix lancer"><b>${bouton}</b></button></article>`),
    );
  }

  /** 17 h 58 : la journée est finie, Chlack non. */
  montreDepart(p: Partie): void {
    const n = enAttente(p).length;
    const reste =
      n === 0
        ? 'Personne n’a plus besoin de toi. C’est louche.'
        : n === 1
          ? '1 message attend encore ta réponse.'
          : `${n} messages attendent encore ta réponse.`;
    const bouton = n === 0 ? 'Partir' : 'Partir quand même';
    if (this.racine.querySelector('.sortie')) {
      trouve(this.racine, '.sortie p').textContent = reste;
      trouve(this.racine, '.choix b').textContent = bouton;
      return;
    }
    this.racine.replaceChildren(
      el(`<article class="dossier sortie"><div class="feuille"><span class="led">17:58</span><p>${reste}</p></div>
          <button class="choix lancer"><b>${bouton}</b></button></article>`),
    );
  }

  /** Touche numérotée : la réponse correspondante. */
  frappe(rang: number): void {
    this.racine.querySelector<HTMLButtonElement>(`button[data-i="${rang}"]`)?.click();
  }
}
