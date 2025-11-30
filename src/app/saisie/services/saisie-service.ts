import { computed, inject, Injectable, signal } from '@angular/core';
import { AppRoutes } from '../../_core/constants';
import { SaisieLogement, SaisieSalaire } from '../../_core/models';
import { StorageService } from '../../_core/services/storage/storage-service';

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
  }

  setSaisieLogement(saisie: SaisieLogement) {
    this._saisieLogement.set(saisie);
    this.storageService.setItem('logement', saisie);
  }

  clearAll() {
    this._saisieLogement.set(null);
    this._saisieSalaire.set(null);
    this._completedSteps.set(new Set());

    this.storageService.removeItem('salaire');
    this.storageService.removeItem('logement');
  }
}
