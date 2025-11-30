import { computed, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContexteService {
  private readonly _idDemarchePrimo = signal<string | null>(null);

  idDemarchePrimo = this._idDemarchePrimo.asReadonly();

  estContextePrimo = computed(() => !!this._idDemarchePrimo());

  recupererDemarchePrimo(): Observable<void> {
    console.log("Récupération de l'ID de la démarche primo");
    //simuler une requête asynchrone pour récupérer l'ID de la démarche primo
    if (this._idDemarchePrimo() !== null) {
      return new Observable<void>((observer) => {
        observer.next();
        observer.complete();
      });
    }
    return new Observable<void>((observer) => {
      setTimeout(() => {
        const idRecupere = '234671'; // Valeur simulée
        this._idDemarchePrimo.set(idRecupere);
        observer.next();
        observer.complete();
      }, 1000); // Simule un délai de 1 seconde
    });
  }
}
