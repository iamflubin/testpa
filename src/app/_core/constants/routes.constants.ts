export const APP_ROUTES = {
  acces: 'acces',
  recaptulatif: 'recapitulatif',
  saisie: 'saisie',
  saisieLogement: 'logement',
  saisieSalaire: 'salaire',
  ineligibilite: 'ineligibilite',
} as const;

export const WIZARD_ROUTES = [
  APP_ROUTES.saisieLogement,
  APP_ROUTES.saisieSalaire,
  APP_ROUTES.recaptulatif,
] as const;

export type AppRoutes = (typeof APP_ROUTES)[keyof typeof APP_ROUTES];
