import {
  chancesDeLivraison,
  effetsAffiches,
  livre,
  teste,
  type Livraison,
  type Partie,
} from '../jeu/partie';
import { REGLAGES } from '../jeu/reglages';
import type { Alea } from '../moteur/hasard';
import type { Barre } from './barre';
import { lisOuPasse } from './carte';
import { ecoute } from './clavier';
import type { Contexte } from './contexte';
import { attends, el, mouvementReduit, rejoue, trouve } from './dom';
import { pastilles } from './effets';
import { dessinePhoenix } from './produit';

const INCIDENTS = [
  'La salle B a été réservée. Par la salle B.',
  'Tout le monde a réservé le parking.',
  'L’appli a envoyé 4 000 SMS. À une seule personne.',
  'Le bouton marche. C’est tout le reste.',
  'Un bébé a réservé jusqu’en 2041.',
  'L’écran est blanc. Très blanc.',
];
const SUCCES = [
  'Ça marche. Personne ne sait pourquoi.',
  'Zéro bug. Donc zéro utilisateur.',
  'Le client est content. Méfie-toi.',
  'En ligne. N’y touchez plus.',
  'Régis s’attribue le mérite.',
  'Tout est vert. Même le rouge.',
];

const DUREE_AIGUILLE = 2100;
const ALLERS_RETOURS = 5;

/** L'aiguille balaie la barre, ralentit et s'arrête sur le tirage. */
async function lanceAiguille(ctx: Contexte, aiguille: HTMLElement, tirage: number): Promise<void> {
  if (mouvementReduit()) {
    aiguille.style.left = `${tirage}%`;
    return;
  }
  const debut = performance.now();
  // Trajet total d'une onde triangulaire (période 200) qui finit exactement sur le tirage.
  const trajet = ALLERS_RETOURS * 200 + tirage;
  let borne = 0;
  await new Promise<void>((resolve) => {
    const image = (t: number): void => {
      const u = Math.min(1, (t - debut) / DUREE_AIGUILLE);
      const parcouru = trajet * (1 - (1 - u) ** 3);
      const reste = parcouru % 200;
      aiguille.style.left = `${reste <= 100 ? reste : 200 - reste}%`;
      const passe = Math.floor(parcouru / 25);
      if (passe !== borne) ctx.son('tic', 0.4);
      borne = passe;
      if (u < 1) requestAnimationFrame(image);
      else resolve();
    };
    requestAnimationFrame(image);
  });
}

function hasard<T>(liste: readonly T[], alea: Alea): T {
  return liste[Math.floor(alea() * liste.length)] as T;
}

export async function metEnProd(
  ctx: Contexte,
  zone: HTMLElement,
  barre: Barre,
  depart: Partie,
  alea: Alea,
): Promise<Livraison | { partie: Partie; perduAuTest: true }> {
  let p = depart;
  const cout = pastilles(
    effetsAffiches(p, { texte: '', replique: '', effets: REGLAGES.livraison.test.cout }),
  );
  const vue = el(`<section class="tour livraison">
      <div class="prod">
        <h2>Mise en prod</h2>
        ${dessinePhoenix(p.fonctions, p.etage)}
        <div class="chances"><b data-role="chances"></b><span>de survie</span></div>
        <div class="piste"><i class="sure"></i><i class="aiguille"></i></div>
      </div>
      <div class="choix-duo">
        <button class="choix" data-role="tester"><b>Tester d’abord</b><span class="effets"><span class="pastille monte">+${REGLAGES.livraison.test.bonus} %</span>${cout}</span></button>
        <button class="choix lancer" data-role="livrer"><b>Livrer</b></button>
      </div>
    </section>`);
  const chances = trouve(vue, '[data-role=chances]');
  const affiche = (): void => {
    const c = chancesDeLivraison(p);
    chances.textContent = `${c} %`;
    trouve(vue, '.piste').style.setProperty('--sure', `${c}%`);
  };
  affiche();
  zone.replaceChildren(vue);
  ctx.son('recrue');
  const tester = trouve(vue, '[data-role=tester]') as HTMLButtonElement;

  while (true) {
    const veutTester = await attendsChoix(vue, () => p.teste);
    if (!veutTester) break;
    p = teste(p).partie;
    barre.montre(p);
    tester.disabled = true;
    affiche();
    rejoue(chances, 'bondit');
    if (p.phase === 'fini') {
      await attends(900);
      return { partie: p, perduAuTest: true };
    }
  }

  vue.classList.add('lancee');
  const resultat = livre(p, alea);
  await lanceAiguille(ctx, trouve(vue, '.aiguille'), resultat.tirage);
  await attends(280);
  const { reussie } = resultat;
  ctx.son(reussie ? 'succes' : 'echec');
  ctx.vibre(reussie ? 30 : [60, 40, 120]);
  vue.classList.add(reussie ? 'reussie' : 'ratee');
  const texte = hasard(reussie ? SUCCES : INCIDENTS, alea);
  trouve(vue, '.prod').append(
    el(`<div class="tampon-prod"><b>${reussie ? 'En ligne' : 'Incident'}</b><p>${texte}</p></div>`),
  );
  barre.montre(resultat.partie);
  await attends(400);
  await lisOuPasse(zone, 2600);
  return resultat;
}

/** Vrai si le joueur veut tester, faux s'il livre. */
function attendsChoix(vue: HTMLElement, dejaTeste: () => boolean): Promise<boolean> {
  return new Promise((resolve) => {
    const tester = trouve(vue, '[data-role=tester]');
    const livrer = trouve(vue, '[data-role=livrer]');
    const repond = (valeur: boolean): void => {
      if (valeur && dejaTeste()) return;
      detache();
      tester.onclick = null;
      livrer.onclick = null;
      resolve(valeur);
    };
    const detache = ecoute((action) => {
      if (action !== 'gauche' && action !== 'droite') return false;
      repond(action === 'gauche');
      return true;
    });
    tester.onclick = () => repond(true);
    livrer.onclick = () => repond(false);
  });
}
