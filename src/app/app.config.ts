import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter, TitleStrategy } from '@angular/router';

import { firstValueFrom, switchMap } from 'rxjs';
import { ContexteService } from './_core/services/contexte-service';
import { EligibiliteService } from './_core/services/eligibilite-service';
import { CustomTitleStrategy } from './_core/title-strategy';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAppInitializer(() => {
      const contexteService = inject(ContexteService);
      const eligibiteService = inject(EligibiliteService);

      const eligibiliteObservable$ = contexteService
        .recupererDemarchePrimo()
        .pipe(
          switchMap(() => eligibiteService.calculerEligibilite(contexteService.estContextePrimo())),
        );

      return firstValueFrom(eligibiliteObservable$);
    }),
    {
      provide: TitleStrategy,
      useClass: CustomTitleStrategy,
    },
  ],
};
