import { Routes } from '@angular/router';
import { AppRoutes } from '../_core/constants';
import { Logement } from './pages/logement/logement';
import { Salaire } from './pages/salaire/salaire';
import { Saisie } from './saisie';

export const SAISIE_ROUTES: Routes = [
  {
    path: '',
    component: Saisie,
    children: [
      {
        path: '',
        redirectTo: 'salaire',
        pathMatch: 'full',
      },
      {
        path: 'salaire',
        title: 'Salaire',
        component: Salaire,
        data: { step: 'salaire' satisfies AppRoutes },
      },
      {
        path: 'logement',
        title: 'Logement',
        component: Logement,
        data: { step: 'logement' satisfies AppRoutes },
        //canMatch: [stepGuard],
      },
    ],
  },
];
