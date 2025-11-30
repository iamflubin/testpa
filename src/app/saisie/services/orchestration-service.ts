import { Injectable } from '@angular/core';
import { APP_ROUTES, AppRoutes } from '../../_core/constants';

@Injectable({
  providedIn: 'root',
})
export class OrchestrationService {
  getNextUrl(currentStep: AppRoutes): string | null {
    if (currentStep === 'salaire') {
      return `${APP_ROUTES.saisie}/${APP_ROUTES.saisieLogement}`;
    }

    if (currentStep === 'logement') {
      return `${APP_ROUTES.saisie}/${APP_ROUTES.recaptulatif}`;
    }

    return null;
  }

  getPreviousUrl(currentStep: AppRoutes): string | null {
    if (currentStep === 'recapitulatif') {
      return `${APP_ROUTES.saisie}/${APP_ROUTES.saisieLogement}`;
    }

    if (currentStep === 'logement') {
      return `${APP_ROUTES.saisie}/${APP_ROUTES.saisieSalaire}`;
    }

    return null;
  }
}
