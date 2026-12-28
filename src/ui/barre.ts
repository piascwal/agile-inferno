import type { IdPersonnage } from '../jeu/apparences';
import { APPARENCES } from '../jeu/apparences';
import { etage as infosEtage } from '../jeu/etages';
import type { Partie } from '../jeu/partie';
import { PERSONNAGES } from '../jeu/personnages';
import { REGLAGES } from '../jeu/reglages';
import { JAUGES, type Effets, type Jauges } from '../jeu/types';
import type { Contexte } from './contexte';
import { el, rejoue, tous, trouve } from './dom';
import { ampleur } from './effets';
import { FLECHE_BAS, FLECHE_HAUT, ICONES, ICONES_JAUGE, NOMS_JAUGE } from './icones';
import { dessinePortrait } from './portraits/portrait';

/** Le haut de l'écran : étage, avancée du sprint, jauges et équipe. */
export class Barre {
  readonly racine = el(`
    <header class="barre">
      <div class="cadran">
        <span class="led" data-role="etage"></span>
        <span class="lieu"><b data-role="cercle"></b><i class="avancee" data-role="avancee"></i></span>
        <button class="rond" data-role="pause" aria-label="Pause">${ICONES.pause}</button>
      </div>
      <div class="jauges">
        ${JAUGES.map(
          (
            j,
          ) => `<div class="jauge" data-jauge="${j}" role="meter" aria-label="${NOMS_JAUGE[j]}" aria-valuemin="0" aria-valuemax="100">
            <div class="niveau"></div>
            <span class="apercu"></span>
            <span class="intitule">${ICONES_JAUGE[j]}<b>${NOMS_JAUGE[j]}</b></span>
            <span class="valeur"></span>
          </div>`,
        ).join('')}
      </div>
      <div class="equipe" data-role="equipe"></div>
    </header>`);

  private precedentes: Jauges | undefined;

  constructor(
    private readonly ctx: Contexte,
    ouvrePause: () => void,
    montreRecrue: (id: IdPersonnage) => void,
  ) {
    trouve(this.racine, '[data-role=pause]').addEventListener('click', ouvrePause);
    trouve(this.racine, '[data-role=equipe]').addEventListener('click', (e) => {
      const bouton =
        e.target instanceof Element ? e.target.closest<HTMLElement>('[data-id]') : null;
      if (bouton?.dataset.id) montreRecrue(bouton.dataset.id as IdPersonnage);
    });
  }

  montre(p: Partie): void {
    const infos = infosEtage(p.etage);
    trouve(this.racine, '[data-role=etage]').textContent = `-${p.etage}`;
    trouve(this.racine, '[data-role=cercle]').textContent = infos.cercle;
    trouve(this.racine, '[data-role=avancee]').innerHTML =
      p.pioche
        .map((_, i) => `<i class="${i < p.rang ? 'faite' : i === p.rang ? 'ici' : ''}"></i>`)
        .join('') + `<span class="${p.phase === 'cartes' ? '' : 'ici'}">${ICONES.prod}</span>`;
    this.montreEquipe(p.equipe);
    this.montreJauges(p.jauges);
  }

  private montreEquipe(equipe: readonly IdPersonnage[]): void {
    const zone = trouve(this.racine, '[data-role=equipe]');
    const cle = equipe.join();
    if (zone.dataset.cle === cle) return;
    zone.dataset.cle = cle;
    zone.innerHTML = equipe
      .map(
        (id) =>
          `<button class="vignette" data-id="${id}" aria-label="${PERSONNAGES[id].nom}">${dessinePortrait(APPARENCES[id])}</button>`,
      )
      .join('');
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

  /** Pendant le glissement, montre ce que le choix ferait aux jauges. */
  apercu(effets: Effets | undefined): void {
    for (const tuile of tous(this.racine, '.jauge')) {
      const v = effets?.[tuile.dataset.jauge as keyof Effets] ?? 0;
      trouve(tuile, '.apercu').innerHTML = v
        ? (v > 0 ? FLECHE_HAUT : FLECHE_BAS).repeat(ampleur(v))
        : '';
      tuile.classList.toggle('visee', v !== 0);
    }
  }

  oublie(): void {
    this.precedentes = undefined;
  }
}
