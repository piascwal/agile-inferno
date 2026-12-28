import type { IdPersonnage } from './apparences';

export interface Personnage {
  readonly nom: string;
  readonly titre: string;
  /** Pour accorder les textes. */
  readonly feminin?: true;
}

export const PERSONNAGES: Readonly<Record<IdPersonnage, Personnage>> = {
  regis: { nom: 'Régis', titre: 'Directeur de projet' },
  brisac: { nom: 'Mme de Brisac', titre: 'Directrice générale', feminin: true },
  brandon: { nom: 'Brandon', titre: 'CTO visionnaire' },
  solange: { nom: 'Solange', titre: 'Bonheur au travail', feminin: true },
  jeanEudes: { nom: 'Jean-Eudes', titre: 'Commercial' },
  cerise: { nom: 'Cerise', titre: 'Marketing', feminin: true },
  patrice: { nom: 'Patrice', titre: 'Contrôle de gestion' },
  consultant: { nom: 'Maître Yvon', titre: 'Consultant, 3 000 €/jour' },
  client: { nom: 'Le Client', titre: 'Est en train d’écrire' },
  lucifer: { nom: 'Lucien F.', titre: 'Président fondateur' },
  kevin: { nom: 'Kévin', titre: 'Stagiaire' },
  karim: { nom: 'Karim', titre: 'DevOps, debout depuis mardi' },
  ingrid: { nom: 'Ingrid', titre: 'Gardienne du code', feminin: true },
  theo: { nom: 'Théo', titre: 'Développeur 10×' },
  nadege: { nom: 'Nadège', titre: 'Démissionnaire silencieuse', feminin: true },
  fatou: { nom: 'Fatou', titre: 'QA nihiliste', feminin: true },
  bastien: { nom: 'Bastien', titre: 'Scrum Master' },
  chloe: { nom: 'Chloé', titre: 'UX au pixel près', feminin: true },
  jeanMi: { nom: 'Jean-Mi', titre: 'COBOL, retraite dans 8 mois' },
  priscillia: { nom: 'Priscillia', titre: 'Product Owner, dit oui', feminin: true },
  dimitri: { nom: 'Dimitri', titre: 'Freelance fantôme' },
  gauthier: { nom: 'Gauthier', titre: 'Refactoreur compulsif' },
  ia: { nom: 'Copainlote', titre: 'IA, sûre d’elle', feminin: true },
  machine: { nom: 'La Machine', titre: 'Café, soutien moral', feminin: true },
};
