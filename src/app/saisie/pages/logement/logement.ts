import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { UrlTree } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { APP_ROUTES } from '../../../_core/constants';
import { ButtonsBar } from '../../../_shared/components/buttons-bar/buttons-bar';
import { BaseWizardStep } from '../../../base-wizard-step';
import { WizardStep } from '../../../wizard-step';

@Component({
  selector: 'app-logement',
  imports: [ReactiveFormsModule, ButtonsBar],
  templateUrl: './logement.html',
  styleUrl: './logement.scss',
})
export class Logement extends BaseWizardStep<FormGroup> implements OnInit, WizardStep {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly affichageDateEntree = signal(false);

  protected override readonly form = this.fb.group({
    adresse: ['', Validators.required],
    dateEntree: [{ value: '', disabled: false }],
  });

  private readonly destroyRef = inject(DestroyRef);

  get adresse() {
    return this.form.controls.adresse;
  }

  get dateEntree() {
    return this.form.controls.dateEntree;
  }

  ngOnInit(): void {
    this.gererAffichageDateEntree();
    const saisieLogement = this.saisieService.saisieLogement();
    if (saisieLogement) {
      this.form.patchValue(saisieLogement);
    }
  }

  protected override saveForm(): void {
    this.saisieService.setSaisieLogement(this.form.getRawValue());
  }

  protected override calculateNextStep(): UrlTree | null {
    return this.router.createUrlTree([APP_ROUTES.recaptulatif]);
  }

  protected override calculatePreviousStep(): UrlTree | null {
    return this.router.createUrlTree([APP_ROUTES.saisie, APP_ROUTES.saisieSalaire]);
  }

  private gererAffichageDateEntree() {
    const saisieSalaire = this.saisieService.saisieSalaire()?.salaireBrut ?? 0;

    this.adresse.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        const show = value.trim() !== '' && saisieSalaire < 1500;
        this.affichageDateEntree.set(show);
        if (show) {
          this.dateEntree.setValidators(Validators.required);
          this.dateEntree.enable();
        } else {
          this.dateEntree.clearValidators();
          this.dateEntree.disable();
          this.dateEntree.reset('', { emitEvent: false });
        }
        this.dateEntree.updateValueAndValidity();
      });
  }
}
