import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { AppShell } from './_core/components/app-shell/app-shell';
import { APP_ROUTES } from './_core/constants';
import { accesGuard } from './_core/guards/acces-guard';
import { eligibiliteGuard } from './_core/guards/eligibilite-guard';
import { EligibiliteService } from './_core/services/eligibilite-service';

export const routes: Routes = [
  {
    path: '',
    component: AppShell,
    children: [
      {
        path: '',
        canActivate: [eligibiliteGuard],
        canActivateChild: [eligibiliteGuard],
        children: [
          {
            path: '',
            redirectTo: APP_ROUTES.acces,
            pathMatch: 'full',
          },
          {
            path: APP_ROUTES.acces,
            loadChildren: () => import('./acces/acces.routes').then((m) => m.ACCES_ROUTES),
          },
          {
            path: APP_ROUTES.saisie,
            canActivate: [accesGuard],
            canActivateChild: [accesGuard],
            loadChildren: () => import('./saisie/saisie.routes').then((m) => m.SAISIE_ROUTES),
          },
          {
            path: APP_ROUTES.recaptulatif,
            canActivate: [accesGuard],
            canActivateChild: [accesGuard],
            loadChildren: () =>
              import('./recapitulatif/recapitulatif.routes').then((m) => m.RECAPITULATIF_ROUTES),
          },
        ],
      },
      {
        path: APP_ROUTES.ineligibilite,
        canActivate: [
          () => {
            const motifIneligibilite = inject(EligibiliteService).motifIneligibilite();
            const router = inject(Router);
            if (!motifIneligibilite) {
              return router.createUrlTree([APP_ROUTES.acces]);
            }
            return false;
          },
        ],
        loadChildren: () =>
          import('./ineligibilite/ineligibilite.routes').then((m) => m.INELIGIBILITE_ROUTES),
      },
    ],
  },
  {
    path: '**',
    redirectTo: APP_ROUTES.acces,
  },
];
