import { computed, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { MotifIneligibilite } from '../constants';

@Injectable({
  providedIn: 'root',
})
export class EligibiliteService {
  private readonly _motifIneligibilite = signal<MotifIneligibilite | null>(null);
  private readonly _accesOk = signal<boolean>(false);

  accesOk = this._accesOk.asReadonly();

  estEligible = computed(() => this.motifIneligibilite() === null);

  motifIneligibilite = this._motifIneligibilite.asReadonly();

  calculerEligibilite(primo: boolean): Observable<void> {
    console.log("Calcul de l'éligibilité pour le contexte primo:", primo);
    // Implémentation fictive pour l'exemple
    if (this.motifIneligibilite() !== null) {
      return new Observable<void>((observer) => {
        observer.next();
        observer.complete();
      });
    }
    // Simuler un appel asynchrone pour calculer l'éligibilité
    return new Observable<void>((observer) => {
      setTimeout(() => {
        observer.next();
        observer.complete();
      }, 1000);
    });
  }

  setMotifIneligibilite(motif: MotifIneligibilite): void {
    this._motifIneligibilite.set(motif);
    this._accesOk.set(false);
  }

  setAccesOk(): void {
    this._motifIneligibilite.set(null);
    this._accesOk.set(true);
  }
}
