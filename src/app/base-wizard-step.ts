import { Directive, inject } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { Router, UrlTree } from '@angular/router';
import { SaisieService } from './_core/services/saisie-service';
import { WizardStep } from './wizard-step';

@Directive()
export abstract class BaseWizardStep<TForm extends AbstractControl | null = null>
  implements WizardStep
{
  protected readonly router = inject(Router);
  protected readonly saisieService = inject(SaisieService);

  protected abstract get form(): TForm;

  async next(): Promise<void> {
    const form = this.form;
    if (form && 'markAllAsTouched' in form) {
      form.markAllAsTouched();
      if (!form.valid) return;
    }
    const continueNavigation = this.beforeNext();
    if (continueNavigation === false) return;
    this.saveForm();
    const urlTree = this.calculateNextStep();
    if (urlTree) await this.router.navigateByUrl(urlTree);
  }

  async previous(): Promise<void> {
    const urlTree = this.calculatePreviousStep();
    if (urlTree) await this.router.navigateByUrl(urlTree);
  }

  protected beforeNext(): boolean | void {
    /* empty */
  }

  protected saveForm(): void {
    /* empty */
  }

  protected calculateNextStep(): UrlTree | null {
    return null;
  }

  protected calculatePreviousStep(): UrlTree | null {
    return null;
  }
}
