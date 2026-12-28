import { REGLAGES } from '../jeu/reglages';
import { ecoute } from './clavier';
import type { Contexte } from './contexte';
import { el, trouve } from './dom';

const JOURNAL = [
  "$ git commit -m 'fix'",
  '$ git push --force origin main',
  '$ git blame utils.js → 100 % Kévin',
  '$ npm install espoir → introuvable',
  "Merging 'fix-du-fix-du-fix'…",
  "$ git commit -m 'ça devrait marcher'",
  'CONFLICT : ame_de_dev.js',
  '$ rm -rf node_modules (encore)',
  "$ git commit -m 'aaaaaa'",
  'Compilation… 42 %… 43 %… bloquée.',
  '// À enlever avant la prod (2019)',
  'Onglet Stack Overflow n° 38 ouvert',
  "console.log('ici')",
  "console.log('ICI ENCORE')",
  '$ docker restart tout',
  '// désolé, il est 3 h du matin',
  'warning : vous n’avez pas cligné des yeux',
  '1 test échoué. Test supprimé.',
  '$ git checkout -b hotfix-du-hotfix',
  'Segmentation fault (dans ta vie)',
  "$ git commit -m 'dernier commit'",
  "$ git commit -m 'vraiment dernier'",
  'Le soleil se lève. Non. C’est l’écran.',
  'Pizza froide détectée.',
];

/** Cinq secondes pour marteler : chaque frappe écrit une ligne. Renvoie la part accomplie. */
export function codeLaNuit(ctx: Contexte, hote: HTMLElement): Promise<number> {
  const { secondes, touches } = REGLAGES.livraison.nuit;
  const vue = el(`<button class="nuit" aria-label="Coder">
      <span class="led" data-role="heure">3:00</span><span class="journal"></span>
      <b class="consigne">Tape !</b><span class="charge"><i></i></span></button>`);
  hote.append(vue);
  const journal = trouve(vue, '.journal');
  let frappes = 0;
  let reste: number = secondes;
  return new Promise((resolve) => {
    const frappe = (): void => {
      frappes++;
      journal.append(el(`<code>${JOURNAL[frappes % JOURNAL.length] ?? ''}</code>`));
      while (journal.children.length > 9) journal.firstElementChild?.remove();
      vue.style.setProperty('--charge', String(Math.min(1, frappes / touches)));
      vue.classList.add('lance');
      ctx.son('touche');
      ctx.vibre(6);
    };
    vue.addEventListener('pointerdown', frappe);
    const detache = ecoute((action) => {
      if (action === 'pause') return false;
      frappe();
      return true;
    });
    const horloge = window.setInterval(() => {
      if (ctx.enPause || frappes === 0) return;
      reste -= 0.1;
      const minutes = Math.round((1 - reste / secondes) * 180);
      trouve(vue, '[data-role=heure]').textContent =
        `${3 + Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;
      if (reste > 0) return;
      clearInterval(horloge);
      detache();
      vue.remove();
      resolve(Math.min(1, frappes / touches));
    }, 100);
  });
}
