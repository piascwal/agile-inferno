import type { IdFonction } from '../jeu/types';

/** Chaque fonction acceptée défigure un peu plus l'appli. */
const FONCTIONS: Readonly<Record<IdFonction, string>> = {
  ia: '<div class="f-ia">Je peux vous aider ? <b>Non.</b></div>',
  cookies: '<div class="f-cookies">312 cookies.<b>OUI</b><small>non</small></div>',
  blockchain: '<div class="f-blockchain">⬡ Certifié bloc n° 1</div>',
  pub: '<div class="f-pub">Votre réunion reprend dans <b>28 s</b></div>',
  neige: `<div class="f-neige">${'<i>✱</i>'.repeat(9)}</div>`,
  captcha: '<div class="f-captcha"><i></i>Je suis un cadre</div>',
  rose: '',
  newsletter: '<div class="f-newsletter">Ne pars pas !</div>',
  avatar: '<div class="f-avatar"><i></i><i></i></div>',
  horoscope: '<div class="f-horoscope">♏ Salle B : à éviter</div>',
  abonnement: '<div class="f-abonnement">9,99 €</div>',
  confettis: `<div class="f-confettis">${'<i></i>'.repeat(14)}</div>`,
};

/** L'appli Phoenix telle que tes choix l'ont faite. */
export function dessinePhoenix(fonctions: readonly IdFonction[], version: number): string {
  const f = (id: IdFonction): string => (fonctions.includes(id) ? FONCTIONS[id] : '');
  return `<div class="phoenix ${fonctions.includes('rose') ? 'rose' : ''}" aria-label="L’appli Phoenix">
      <div class="p-ecran">
        ${f('pub')}
        <div class="p-tete"><b>Phoenix</b><span>v0.${version}</span></div>
        ${f('horoscope')}
        <div class="p-salle"><span>Salle B</span><i>10 places</i>${f('avatar')}</div>
        ${f('captcha')}
        <div class="p-bouton">Réserver ${f('abonnement')}</div>
        ${f('blockchain')}
        ${f('ia')}
        ${f('newsletter')}${f('cookies')}${f('neige')}${f('confettis')}
      </div>
    </div>`;
}
