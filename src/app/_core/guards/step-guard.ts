import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AppRoutes } from '../constants';
import { SaisieService } from '../services/saisie-service';

export const stepGuard: CanMatchFn = (route) => {
  const saisie = inject(SaisieService);
  const router = inject(Router);

  const requestedStep = route.data?.['step'] as AppRoutes;

  if (!requestedStep) return true;

  console.log('Requested step:', requestedStep);

  const nextRequiredStep = saisie.getNextIncompleteStep();

  console.log('Next required step:', nextRequiredStep);

  // User tries to access something before finishing earlier steps
  if (nextRequiredStep && requestedStep !== nextRequiredStep) {
    return router.createUrlTree(['/saisie', nextRequiredStep]);
  }

  return true;
};
