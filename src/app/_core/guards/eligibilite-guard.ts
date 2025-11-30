import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { EligibiliteService } from '../services/eligibilite-service';

export const eligibiliteGuard: CanActivateFn & CanActivateChildFn = () => {
  const eligibiliteService = inject(EligibiliteService);
  const estEligible = eligibiliteService.estEligible();
  const router = inject(Router);

  if (!estEligible) {
    return router.createUrlTree(['/ineligibilite']);
  }

  return estEligible;
};
