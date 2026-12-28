import type { IdPersonnage } from '../jeu/apparences';
import { etage as infosEtage } from '../jeu/etages';
import type { Evenement, Partie } from '../jeu/etat';
import { PERSONNAGES } from '../jeu/personnages';
import { REGLAGES } from '../jeu/reglages';
import { JAUGES, type Jauges } from '../jeu/types';
import { PHRASES } from './bureau';
import type { Contexte } from './contexte';
import { el, rejoue, trouve } from './dom';
import { ICONES, ICONES_JAUGE, NOMS_JAUGE } from './icones';
import { vignette } from './equipe';
import { Notifications } from './notifications';

const OUVERTURE = 9 * 60;
const FERMETURE = 17 * 60 + 58;

/** L'heure du bureau : elle avance avec les dossiers et le temps qu'on y passe. */
function heure(p: Partie): string {
  if (p.phase === 'livraison') return '22:47';
  if (p.phase !== 'journee') return '17:58';
  const entame = p.repondu ? 1 : p.duree ? 1 - (p.reste ?? p.duree) / p.duree : 0;
  const part = Math.min(1, (p.rang + entame) / p.agenda.length);
  const minutes = Math.floor(OUVERTURE + (FERMETURE - OUVERTURE) * part);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
}

/** Le haut de l'écran : étage, avancée du sprint, jauges et équipe. */
export class Barre {
  readonly racine = el(`
    <header class="barre">
      <div class="cadran">
        <span class="led" data-role="etage"></span>
        <span class="lieu"><b data-role="cercle"></b><i class="avancee" data-role="avancee"></i></span>
        <span class="led heure" data-role="heure"></span>
        <button class="rond" data-role="pause" aria-label="Pause">${ICONES.pause}</button>
      </div>
      <div class="jauges">
        ${JAUGES.map(
          (
            j,
          ) => `<div class="jauge" data-jauge="${j}" role="meter" aria-label="${NOMS_JAUGE[j]}" aria-valuemin="0" aria-valuemax="100">
            <div class="niveau"></div>
            <span class="intitule">${ICONES_JAUGE[j]}<b>${NOMS_JAUGE[j]}</b></span>
            <span class="valeur"></span>
          </div>`,
        ).join('')}
      </div>
      <div class="bandeau"><div class="equipe" data-role="equipe"></div></div>
    </header>`);

  readonly notifications: Notifications;
  /** Toucher un visage du bandeau, si la journée le permet. */
  ouvreEquipe: ((id: IdPersonnage) => void) | undefined;

  private precedentes: Jauges | undefined;

  constructor(
    private readonly ctx: Contexte,
    ouvrePause: () => void,
  ) {
    this.notifications = new Notifications(ctx);
    trouve(this.racine, '.bandeau').append(this.notifications.racine);
    trouve(this.racine, '[data-role=pause]').addEventListener('click', ouvrePause);
    trouve(this.racine, '[data-role=equipe]').addEventListener('click', (e) => {
      const bouton =
        e.target instanceof Element ? e.target.closest<HTMLElement>('[data-id]') : null;
      if (bouton?.dataset.id) this.ouvreEquipe?.(bouton.dataset.id as IdPersonnage);
    });
  }

  montre(p: Partie): void {
    const infos = infosEtage(p.etage);
    trouve(this.racine, '[data-role=etage]').textContent = `-${p.etage}`;
    trouve(this.racine, '[data-role=cercle]').textContent = infos.cercle;
    trouve(this.racine, '[data-role=avancee]').innerHTML =
      p.agenda
        .map((_, i) => `<i class="${i < p.rang ? 'faite' : i === p.rang ? 'ici' : ''}"></i>`)
        .join('') + `<span class="${p.phase === 'livraison' ? 'ici' : ''}">${ICONES.prod}</span>`;
    trouve(this.racine, '[data-role=heure]').textContent = heure(p);
    this.montreEquipe(p);
    this.montreJauges(p.jauges);
  }

  private montreEquipe({ equipe }: Partie): void {
    const zone = trouve(this.racine, '[data-role=equipe]');
    const cle = JSON.stringify(equipe);
    if (zone.dataset.cle === cle) return;
    zone.dataset.cle = cle;
    zone.innerHTML = equipe.map(vignette).join('');
  }

  private montreJauges(jauges: Jauges): void {
    const avant = this.precedentes;
    this.precedentes = jauges;
    let rang = 0;
    for (const j of JAUGES) {
      const tuile = trouve(this.racine, `.jauge[data-jauge=${j}]`);
      const v = jauges[j];
      tuile.style.setProperty('--niveau', `${v}%`);
      tuile.setAttribute('aria-valuenow', String(v));
      trouve(tuile, '.valeur').textContent = String(v);
      const danger = v <= REGLAGES.seuilDanger;
      const nouveauDanger = danger && !tuile.classList.contains('danger');
      tuile.classList.toggle('danger', danger);
      const ecart = avant ? v - avant[j] : 0;
      if (ecart === 0) continue;
      this.ctx.son(ecart > 0 ? 'gain' : 'perte', rang++);
      if (nouveauDanger && ecart < 0) this.ctx.son('danger');
      rejoue(tuile, ecart > 0 ? 'gagne' : 'perd');
      const bulle = el(
        `<span class="ecart ${ecart > 0 ? 'monte' : 'baisse'}">${ecart > 0 ? '+' : '−'}${Math.abs(ecart)}</span>`,
      );
      tuile.append(bulle);
      setTimeout(() => bulle.remove(), 1300);
    }
  }

  /** Ce qui arrive aux gens s'annonce toujours au même endroit. */
  raconte(evenements: readonly Evenement[]): void {
    for (const e of evenements) {
      if (!('qui' in e)) continue;
      const { nom } = PERSONNAGES[e.qui];
      this.notifications.pousse({ qui: e.qui, titre: nom, texte: PHRASES[e.type], grave: true });
    }
  }

  oublie(): void {
    this.precedentes = undefined;
    this.notifications.oublie();
  }
}
