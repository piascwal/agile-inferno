import { APPARENCES, type IdPersonnage } from '../jeu/apparences';
import { humeur, sensible, type Coequipier } from '../jeu/equipe';
import type { Partie } from '../jeu/etat';
import { gestesPossibles, type Geste } from '../jeu/gestes';
import { effetsReels } from '../jeu/jauges';
import { ids } from '../jeu/consequences';
import { PERSONNAGES } from '../jeu/personnages';
import { recrue } from '../jeu/recrues';
import { REGLAGES } from '../jeu/reglages';
import { el, tous, trouve } from './dom';
import { annonce } from './effets';
import { ICONES } from './icones';
import { dessinePortrait } from './portraits/portrait';

const NOMS: Readonly<Record<Geste, string>> = {
  cafe: 'Payer un café',
  conge: 'Donner sa journée',
  denonce: 'Dénoncer',
  vire: 'Virer',
};
const GRAVES: readonly Geste[] = ['denonce', 'vire'];

export function etatDe(c: Coequipier): string {
  if (c.absent) return 'En congé';
  if (!sensible(c.id)) return 'Imperturbable';
  if (c.rancune) return 'T’en veut à mort';
  return { calme: 'Va bien', tendu: 'Sourit trop', bout: 'Au bord du burn-out' }[humeur(c)];
}

/** Une vignette ronde, cerclée par le calme qui reste. */
export function vignette(c: Coequipier): string {
  return `<button class="vignette ${c.absent ? 'absent' : ''} ${humeur(c)}" data-id="${c.id}" style="--calme:${100 - c.nerfs}" aria-label="${PERSONNAGES[c.id].nom} : ${etatDe(c)}"><span>${dessinePortrait(APPARENCES[c.id], humeur(c))}</span></button>`;
}

function boutonGeste(p: Partie, geste: Geste, possible: boolean): string {
  const g = REGLAGES.gestes[geste];
  const effets = effetsReels(g.effets, p.etage, ids(p));
  const calme = { nerfs: g.nerfs, ...('tous' in g && geste === 'vire' && { tous: g.tous }) };
  return `<button class="geste-equipe ${GRAVES.includes(geste) ? 'grave' : ''}" data-geste="${geste}" ${possible ? '' : 'disabled'}>${ICONES[geste]}<b>${NOMS[geste]}</b><span class="effets">${annonce(effets, calme)}</span></button>`;
}

/** L'équipe : des visages, des nerfs, et ce que tu leur fais. */
export class PanneauEquipe {
  readonly racine = el(`<section class="volet collegues" data-volet="equipe">
      <h2>L’équipe <span class="jetons"></span></h2>
      <div class="rangee"></div><div class="sujet"></div>
    </section>`);
  private choisi: IdPersonnage | undefined;
  private cle = '';

  constructor(
    private readonly agit: (geste: Geste, id: IdPersonnage) => void,
    private readonly redessine: () => void,
  ) {
    this.racine.addEventListener('click', (e) => {
      const bouton = e.target instanceof Element ? e.target.closest('button') : null;
      if (!bouton) return;
      if (bouton.dataset.id) this.choisis(bouton.dataset.id as IdPersonnage);
      else if (bouton.dataset.geste) this.presse(bouton);
    });
  }

  choisis(id: IdPersonnage): void {
    this.choisi = id;
    this.redessine();
  }

  /** Virer quelqu'un demande deux pressions. */
  private presse(bouton: HTMLElement): void {
    const geste = bouton.dataset.geste as Geste;
    if (geste === 'vire' && !bouton.classList.contains('arme')) {
      bouton.classList.add('arme');
      trouve(bouton, 'b').textContent = 'Vraiment ?';
      return;
    }
    if (this.choisi) this.agit(geste, this.choisi);
  }

  montre(p: Partie): void {
    if (!p.equipe.some((c) => c.id === this.choisi)) {
      this.choisi = [...p.equipe].sort((a, b) => b.nerfs - a.nerfs)[0]?.id;
    }
    const cle = JSON.stringify([p.equipe, p.gestes, p.denonce, this.choisi, p.etage]);
    if (cle === this.cle) return;
    this.cle = cle;
    trouve(this.racine, '.jetons').innerHTML = Array.from(
      { length: REGLAGES.gestesParJour },
      (_, i) => `<i class="${i < p.gestes ? '' : 'use'}"></i>`,
    ).join('');
    trouve(this.racine, '.rangee').innerHTML = p.equipe.map(vignette).join('');
    for (const v of tous(this.racine, '.vignette')) {
      v.classList.toggle('choisie', v.dataset.id === this.choisi);
    }
    const c = p.equipe.find((e) => e.id === this.choisi);
    trouve(this.racine, '.sujet').replaceChildren(
      c ? this.sujet(p, c) : el('<p class="desert">Il ne reste plus personne.</p>'),
    );
  }

  private sujet(p: Partie, c: Coequipier): HTMLElement {
    const { nom, titre } = PERSONNAGES[c.id];
    const permis = gestesPossibles(p, c.id);
    const gestes: Geste[] = sensible(c.id) ? ['cafe', 'conge', 'denonce', 'vire'] : ['vire'];
    return el(`<div class="collegue ${humeur(c)}" style="--calme:${100 - c.nerfs}">
        <div class="cadre vivant">${dessinePortrait(APPARENCES[c.id], humeur(c), true)}
          <p class="plaque"><b>${nom}</b><span>${titre}</span></p></div>
        <p class="etat"><b>${etatDe(c)}</b><i class="barre-calme"></i><em>${recrue(c.id).pouvoir}</em></p>
        <div class="gestes">${gestes.map((g) => boutonGeste(p, g, permis.includes(g))).join('')}</div>
      </div>`);
  }

  frappe(rang: number): void {
    tous(this.racine, '.geste-equipe')[rang]?.click();
  }
}
