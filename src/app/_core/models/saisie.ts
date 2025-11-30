export interface SaisieSalaire {
  salaireBrut: number;
}

export interface SaisieLogement {
  dateEntree?: string;
  adresse: string;
}

export interface AppState {
  saisieSalaire?: SaisieSalaire;
  saisieLogement?: SaisieLogement;
}
