import { APPARENCES, type IdPersonnage } from '../jeu/apparences';
import { effetsAffiches, type Partie, type Suite } from '../jeu/partie';
import { PERSONNAGES } from '../jeu/personnages';
import { REGLAGES } from '../jeu/reglages';
import type { Carte, Choix, Cote } from '../jeu/types';
import type { Barre } from './barre';
import { ecoute } from './clavier';
import type { Contexte } from './contexte';
import { attends, el, mouvementReduit, trouve } from './dom';
import { PASTILLE_MYSTERE, pastilles } from './effets';
import { rendGlissable } from './glisse';
import { dessinePortrait, dessineSilhouette } from './portraits/portrait';

const LECTURE_MIN = 1000;
const LECTURE_PAR_LETTRE = 26;

function boutonChoix(p: Partie, choix: Choix, cote: Cote): string {
  const effets = choix.siPerdu ? PASTILLE_MYSTERE : pastilles(effetsAffiches(p, choix));
  return `<button class="choix" data-cote="${cote}"><b>${choix.texte}</b><span class="effets">${effets}</span></button>`;
}

function vueCarte(carte: Carte): string {
  const { nom, titre } = PERSONNAGES[carte.qui];
  return `<article class="carte vivant" data-qui="${carte.qui}">
      ${carte.urgente ? '<div class="meche"><i></i></div>' : ''}
      <div class="visage">${dessinePortrait(APPARENCES[carte.qui])}
        <p class="plaque"><b>${nom}</b><span>${titre}</span></p>
      </div>
      <p class="bulle">${carte.texte}</p>
      <span class="tampon gauche">${carte.gauche.texte}</span><span class="tampon droite">${carte.droite.texte}</span>
    </article>`;
}

/** Fait brûler la mèche ; appelle `expire` quand il n'y en a plus. */
function allumeMeche(ctx: Contexte, meche: HTMLElement, expire: () => void): () => void {
  let reste = REGLAGES.secondesUrgence;
  let avant = performance.now();
  let image = 0;
  let dernierTic = Math.ceil(reste);
  const brule = (t: number): void => {
    if (!meche.isConnected) return;
    if (!ctx.enPause) reste -= (t - avant) / 1000;
    avant = t;
    meche.style.setProperty('--reste', String(Math.max(0, reste / REGLAGES.secondesUrgence)));
    const seconde = Math.ceil(reste);
    if (seconde < dernierTic) ctx.son('tic', seconde <= 3 ? 1 : 0);
    dernierTic = seconde;
    if (reste <= 0) expire();
    else image = requestAnimationFrame(brule);
  };
  image = requestAnimationFrame(brule);
  return () => cancelAnimationFrame(image);
}

/** Pose une carte et attend la décision. */
export function poseCarte(
  ctx: Contexte,
  zone: HTMLElement,
  barre: Barre,
  p: Partie,
  carte: Carte,
  aide: boolean,
): Promise<Cote> {
  const vue = el(`<section class="tour">
      <div class="paquet"><div class="dos"></div>${vueCarte(carte)}${aide ? '<div class="doigt"></div>' : ''}</div>
      <div class="choix-duo">${boutonChoix(p, carte.gauche, 'gauche')}${boutonChoix(p, carte.droite, 'droite')}</div>
    </section>`);
  zone.replaceChildren(vue);
  const fiche = trouve(vue, '.carte');
  ctx.son('glisse');

  return new Promise((resolve) => {
    let fini = false;
    const previsualise = (part: number): void => {
      fiche.style.setProperty('--regard', String(part));
      vue.dataset.penche = part < -0.35 ? 'gauche' : part > 0.35 ? 'droite' : '';
      const cote = part < 0 ? carte.gauche : carte.droite;
      const visible = Math.abs(part) > 0.35 && !cote.siPerdu;
      barre.apercu(visible ? effetsAffiches(p, cote) : undefined);
    };
    const choisit = (cote: Cote): void => {
      if (fini) return;
      fini = true;
      eteins();
      debranche();
      detache();
      barre.apercu(undefined);
      vue.classList.add('decidee');
      trouve(vue, `.choix[data-cote=${cote}]`).classList.add('retenu');
      fiche.style.setProperty('--sens', cote === 'gauche' ? '-1' : '1');
      vue.dataset.penche = cote;
      fiche.classList.add('envolee');
      ctx.son('glisse');
      ctx.vibre(12);
      setTimeout(() => resolve(cote), mouvementReduit() ? 0 : 230);
    };
    const detache = ecoute((action) => {
      if (action !== 'gauche' && action !== 'droite') return false;
      choisit(action);
      return true;
    });
    const debranche = rendGlissable(fiche, { bouge: previsualise, choisit });
    for (const cote of ['gauche', 'droite'] as const) {
      const bouton = trouve(vue, `.choix[data-cote=${cote}]`);
      bouton.addEventListener('click', () => choisit(cote));
      bouton.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse' && !fini) previsualise(cote === 'gauche' ? -1 : 1);
      });
      bouton.addEventListener('pointerleave', () => !fini && previsualise(0));
    }
    const chronometree = carte.urgente && ctx.preferences.urgences;
    if (carte.urgente && !chronometree) trouve(vue, '.meche').remove();
    const eteins = chronometree
      ? allumeMeche(ctx, trouve(vue, '.meche'), () => choisit('gauche'))
      : (): void => undefined;
  });
}

/** Attend un délai, un toucher ou une touche : le premier arrivé gagne. */
export async function lisOuPasse(zone: HTMLElement, duree: number): Promise<void> {
  await attends(180);
  await new Promise<void>((resolve) => {
    const passe = (): void => {
      clearTimeout(minuteur);
      zone.removeEventListener('pointerdown', passe);
      detache();
      resolve();
    };
    const minuteur = setTimeout(passe, duree);
    zone.addEventListener('pointerdown', passe);
    const detache = ecoute((action) => {
      if (action === 'pause') return false;
      passe();
      return true;
    });
  });
}

/** La chute : ce que ta décision a donné, en grand. */
export async function montreVerdict(
  ctx: Contexte,
  zone: HTMLElement,
  qui: IdPersonnage,
  suite: Suite,
): Promise<void> {
  const texte = suite.replique ?? '';
  const total = Object.values(suite.effets).reduce((a, b) => a + b, 0);
  const annonce = suite.fusible
    ? `<p class="annonce">${PERSONNAGES[suite.fusible].nom} a été viré à ta place</p>`
    : suite.parti
      ? `<p class="annonce">${PERSONNAGES[suite.parti].nom} quitte l’équipe</p>`
      : suite.fonction
        ? '<p class="annonce">Phoenix a une nouvelle fonction</p>'
        : '';
  const vue = el(
    `<section class="tour"><div class="paquet"><div class="verdict ${total < 0 ? 'mauvais' : 'bon'}" data-long="${texte.length > 34}"><p>${texte}</p>${annonce}<div class="temoin">${dessineSilhouette(APPARENCES[qui])}</div></div></div><div class="choix-duo vide"></div></section>`,
  );
  zone.replaceChildren(vue);
  ctx.son('frappe');
  ctx.vibre(total < 0 ? [18, 30, 24] : 18);
  await lisOuPasse(zone, LECTURE_MIN + texte.length * LECTURE_PAR_LETTRE + (annonce ? 900 : 0));
}
