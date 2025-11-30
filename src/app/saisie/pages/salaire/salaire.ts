import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UrlTree } from '@angular/router';
import { APP_ROUTES } from '../../../_core/constants';
import { ButtonsBar } from '../../../_shared/components/buttons-bar/buttons-bar';
import { BaseWizardStep } from '../../../base-wizard-step';
import { WizardStep } from '../../../wizard-step';

@Component({
  selector: 'app-salaire',
  imports: [ReactiveFormsModule, ButtonsBar],
  templateUrl: './salaire.html',
  styleUrl: './salaire.scss',
})
export class Salaire extends BaseWizardStep<FormGroup> implements OnInit, WizardStep {
  protected readonly fb = inject(NonNullableFormBuilder);

  protected override readonly form = this.fb.group({
    salaireBrut: [0, Validators.required],
  });

  get f() {
    return this.form.controls;
  }

  ngOnInit(): void {
    const saisieSalaire = this.saisieService.saisieSalaire();
    if (saisieSalaire) {
      this.form.patchValue(saisieSalaire);
    }
  }

  protected override saveForm(): void {
    this.saisieService.setSaisieSalaire(this.form.getRawValue());
  }

  protected override calculateNextStep(): UrlTree | null {
    return this.router.createUrlTree([APP_ROUTES.saisie, APP_ROUTES.saisieLogement]);
  }
}
