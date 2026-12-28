import type { Dossier } from '../types';
import { choix, dossier } from './fabrique';

export const FINALE: Dossier = dossier(
  'finale',
  'lucifer',
  'Dernier étage',
  'Phoenix est en ligne. Trois utilisateurs, dont deux par erreur. C’est exactement ce que je voulais. Assieds-toi. Ce fauteuil se libère tous les deux ou trois siècles, et je crois que tu as le profil. Tu signes ?',
  [
    choix('Signer. Le fauteuil a l’air confortable', [0, 0, 0], '', { fin: 'trone' }),
    choix('Refuser et partir par l’escalier de secours', [0, 0, 0], '', { fin: 'escalier' }),
  ],
);
