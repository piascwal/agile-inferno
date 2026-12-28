import { chancesDeLivraison, livre, nuitBlanche } from '../jeu/soir';
import type { Partie } from '../jeu/etat';
import { REGLAGES } from '../jeu/reglages';
import type { Alea } from '../moteur/hasard';
import type { Barre } from './barre';
import { lisOuPasse } from './lecture';
import { ecoute } from './clavier';
import type { Contexte } from './contexte';
import { attends, el, mouvementReduit, rejoue, trouve } from './dom';
import { pastilleCalme } from './effets';
import { codeLaNuit } from './nuit';
import { dessinePhoenix } from './produit';

const INCIDENTS = [
  'La salle B a été réservée. Par la salle B. Elle refuse de se libérer.',
  'Tout le monde a réservé le parking. En même temps. Pour y dormir.',
  'L’appli a envoyé 4 000 SMS de confirmation. À une seule personne. À 3 h du matin.',
  'Le bouton marche très bien. C’est absolument tout le reste qui est tombé.',
  'Un bébé a réservé toutes les salles jusqu’en 2041. Il est très bien noté.',
  'L’écran est blanc. Le client demande si c’est le nouveau design.',
];
const SUCCES = [
  'Ça marche. Personne ne sait pourquoi. Personne ne posera la question.',
  'Zéro bug signalé. Il faut dire qu’il y a zéro utilisateur.',
  'Le client est content. Cela n’était jamais arrivé. Méfie-toi.',
  'C’est en ligne. Que plus personne ne respire près du serveur.',
  'Tout fonctionne. Régis a déjà posté sur LinkedIn que c’était lui.',
  'Tous les voyants sont verts. Même le rouge, on l’a repeint.',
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
): Promise<Partie> {
  let p = depart;
  const { bonus, nerfs } = REGLAGES.livraison.nuit;
  const vue = el(`<section class="tour livraison">
      <div class="prod">
        <h2>Mise en prod</h2>
        ${dessinePhoenix(p.fonctions, p.etage)}
        <div class="chances"><b data-role="chances"></b><span>de survie</span></div>
        <div class="piste"><i class="sure"></i><i class="aiguille"></i></div>
      </div>
      <div class="choix-duo">
        <button class="choix" data-role="nuit"><b>Nuit blanche</b><span class="effets"><span class="pastille monte">+${bonus} %</span>${pastilleCalme(nerfs)}</span></button>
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
  const nuit = trouve(vue, '[data-role=nuit]') as HTMLButtonElement;

  if (await veilleOuLivre(vue)) {
    nuit.disabled = true;
    const part = await codeLaNuit(ctx, trouve(vue, '.prod'));
    const { partie, evenements } = nuitBlanche(p, part);
    p = partie;
    barre.raconte(evenements);
    barre.montre(p);
    affiche();
    rejoue(chances, 'bondit');
    if (p.phase === 'fini') {
      await attends(900);
      return p;
    }
    await veilleOuLivre(vue, true);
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
  barre.raconte(resultat.evenements);
  await attends(400);
  await lisOuPasse(zone, 5000);
  return resultat.partie;
}

/** Vrai si le joueur veut veiller, faux s'il livre. */
function veilleOuLivre(vue: HTMLElement, dejaVeille = false): Promise<boolean> {
  return new Promise((resolve) => {
    const nuit = trouve(vue, '[data-role=nuit]');
    const livrer = trouve(vue, '[data-role=livrer]');
    const repond = (veille: boolean): void => {
      if (veille && dejaVeille) return;
      detache();
      nuit.onclick = null;
      livrer.onclick = null;
      resolve(veille);
    };
    const detache = ecoute((action, rang) => {
      if (action === 'suite') repond(false);
      else if (action === 'choix' && rang < 2) repond(rang === 0);
      else return false;
      return true;
    });
    nuit.onclick = () => repond(true);
    livrer.onclick = () => repond(false);
  });
}
