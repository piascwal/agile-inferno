import { ecoute } from './clavier';
import { attends } from './dom';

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
