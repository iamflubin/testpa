import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { EligibiliteService } from '../services/eligibilite-service';

export const accesGuard: CanActivateFn & CanActivateChildFn = () => {
  const eligibiliteService = inject(EligibiliteService);
  const accesOk = eligibiliteService.accesOk();
  const router = inject(Router);

  if (!accesOk) {
    return router.createUrlTree(['/']);
  }

  return accesOk;
};
