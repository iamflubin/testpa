export const MOTIF_INELIGIBILITE = {
  ageInf25: 'AGE_INF_25',
  ageSup65: 'AGE_SUP_65',
  statutProfessionnel: 'STATUT_PROFESSIONNEL',
  situationLogement: 'SITUATION_LOGEMENT',
  ressources: 'RESSOURCES',
  residenceFrance: 'RESIDENCE_FRANCE',
} as const;

export type MotifIneligibilite = (typeof MOTIF_INELIGIBILITE)[keyof typeof MOTIF_INELIGIBILITE];
