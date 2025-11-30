import { computed, inject, Injectable, signal } from '@angular/core';
import { AppRoutes, WIZARD_ROUTES } from '../constants';
import { SaisieLogement, SaisieSalaire } from '../models';
import { StorageService } from './storage/storage-service';

@Injectable({
  providedIn: 'root',
})
export class SaisieService {
  private readonly _completedSteps = signal<Set<AppRoutes>>(new Set());

  private readonly storageService = inject(StorageService);

  private readonly _saisieSalaire = signal<SaisieSalaire | null>(
    this.storageService.getItem('salaire'),
  );

  private readonly _saisieLogement = signal<SaisieLogement | null>(
    this.storageService.getItem('logement'),
  );

  saisieSalaire = this._saisieSalaire.asReadonly();
  saisieLogement = this._saisieLogement.asReadonly();
  completedSteps = this._completedSteps.asReadonly();

  finalPayload = computed(() => ({
    ...this.saisieSalaire(),
    ...this.saisieLogement(),
  }));

  setSaisieSalaire(saisie: SaisieSalaire) {
    this._saisieSalaire.set(saisie);
    this.storageService.setItem('salaire', saisie);
    this.markStepCompleted('salaire');
  }

  setSaisieLogement(saisie: SaisieLogement) {
    this._saisieLogement.set(saisie);
    this.storageService.setItem('logement', saisie);
    this.markStepCompleted('logement');
  }

  clearAll() {
    this._saisieLogement.set(null);
    this._saisieSalaire.set(null);
    this._completedSteps.set(new Set());

    this.storageService.removeItem('salaire');
    this.storageService.removeItem('logement');
  }

  getNextIncompleteStep(): AppRoutes | null {
    for (const step of Object.values(WIZARD_ROUTES)) {
      if (!this.isStepCompleted(step)) {
        return step;
      }
    }
    return null;
  }

  private isStepCompleted(step: AppRoutes) {
    return this._completedSteps().has(step);
  }

  private markStepCompleted(step: AppRoutes) {
    /**
         const setCopy = new Set(this._completedSteps());
    setCopy.add(step);
    this._completedSteps.set(setCopy);
     */

    this._completedSteps.update((set) => {
      const newSet = new Set(set);
      newSet.add(step);
      return newSet;
    });
  }
}
