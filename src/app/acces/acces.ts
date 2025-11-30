import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UrlTree } from '@angular/router';
import { APP_ROUTES } from '../_core/constants';
import { EligibiliteService } from '../_core/services/eligibilite-service';
import { ButtonsBar } from '../_shared/components/buttons-bar/buttons-bar';
import { InputRadio } from '../_shared/components/input-radio/input-radio';
import { BaseWizardStep } from '../base-wizard-step';
import { WizardStep } from '../wizard-step';

@Component({
  selector: 'app-acces',
  imports: [ReactiveFormsModule, ButtonsBar, InputRadio],
  templateUrl: './acces.html',
  styleUrl: './acces.scss',
})
export class Acces extends BaseWizardStep<FormGroup> implements OnInit, WizardStep {
  private readonly fb = inject(FormBuilder);
  private readonly eligibiliteService = inject(EligibiliteService);
  protected readonly affichageSalarie = signal(false);

  protected override readonly form = this.fb.group({
    residenceFrance: this.fb.control<boolean | null>(null, Validators.required),
    estSalarie: this.fb.control<boolean | null>({ value: null, disabled: true }),
  });

  private readonly destroyRef = inject(DestroyRef);

  private readonly motifIneligibilite = this.eligibiliteService.motifIneligibilite;

  get residenceFrance() {
    return this.form.controls.residenceFrance;
  }

  get estSalarie() {
    return this.form.controls.estSalarie;
  }

  get f() {
    return this.form.controls;
  }

  ngOnInit(): void {
    this.gererChangementResidenceFrance();
  }

  protected override calculateNextStep(): UrlTree | null {
    const motifIneligibilite = this.motifIneligibilite();

    if (motifIneligibilite) {
      return this.router.createUrlTree([APP_ROUTES.ineligibilite]);
    }

    return this.router.createUrlTree([APP_ROUTES.saisie, APP_ROUTES.saisieSalaire]);
  }

  private gererChangementResidenceFrance() {
    this.residenceFrance.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        const show = value === true;
        this.affichageSalarie.set(show);

        if (show) {
          this.estSalarie?.setValidators(Validators.required);
          this.estSalarie?.enable();
          this.estSalarie?.reset(null, { emitEvent: false });
        } else {
          this.estSalarie?.clearValidators();
          this.estSalarie?.disable();
          this.estSalarie?.reset(null, { emitEvent: false });
        }

        this.estSalarie?.updateValueAndValidity();
      });
  }

  protected override beforeNext(): boolean | void {
    const { residenceFrance, estSalarie } = this.form.value;

    if (!residenceFrance) {
      this.eligibiliteService.setMotifIneligibilite('RESIDENCE_FRANCE');
      return;
    }

    if (!estSalarie) {
      this.eligibiliteService.setMotifIneligibilite('STATUT_PROFESSIONNEL');
      return;
    }

    this.eligibiliteService.setAccesOk();
  }
}
