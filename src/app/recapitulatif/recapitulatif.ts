import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UrlTree } from '@angular/router';
import { APP_ROUTES } from '../_core/constants';
import { ButtonsBar } from '../_shared/components/buttons-bar/buttons-bar';
import { BaseWizardStep } from '../base-wizard-step';
import { WizardStep } from '../wizard-step';

@Component({
  selector: 'app-recapitulatif',
  imports: [ButtonsBar, DatePipe, FormsModule],
  templateUrl: './recapitulatif.html',
  styleUrl: './recapitulatif.scss',
})
export class Recapitulatif extends BaseWizardStep<null> implements WizardStep {
  protected readonly finalPayload = this.saisieService.finalPayload;

  protected override get form(): null {
    return null;
  }

  protected override calculatePreviousStep(): UrlTree | null {
    return this.router.createUrlTree([APP_ROUTES.saisie, APP_ROUTES.saisieLogement]);
  }

  valider(/**event: Event*/) {
    //event.preventDefault();
    // Ici, vous pouvez envoyer finalPayload à un serveur ou effectuer une autre action de validation
    console.log('Données validées :', this.finalPayload());
    alert('Données validées avec succès !');
    this.saisieService.clearAll();
  }

  async goToForm(step: 'salaire' | 'logement'): Promise<void> {
    await this.router.navigate([APP_ROUTES.saisie, step]);
  }
}
