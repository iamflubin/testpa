import { Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-radio',
  imports: [ReactiveFormsModule],
  templateUrl: './input-radio.html',
  styleUrl: './input-radio.scss',
})
export class InputRadio {
  readonly form = input.required<FormGroup>();
  readonly controlName = input.required<string>();
}
