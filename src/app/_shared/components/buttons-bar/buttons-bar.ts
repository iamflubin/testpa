import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-buttons-bar',
  imports: [],
  template: `
    <div class="buttons">
      @if (hasPrevious()) {
        <button
          type="button"
          class="buttons__button buttons__button_previous"
          (click)="previous.emit()"
        >
          Previous
        </button>
      }
      @if (hasNext()) {
        <button class="buttons__button buttons__button_next">{{ nextButtonLabel() }}</button>
      }
    </div>
  `,
  styleUrl: './buttons-bar.scss',
})
export class ButtonsBar {
  readonly hasNext = input(true);
  readonly hasPrevious = input(true);
  readonly nextButtonLabel = input('Next');
  readonly previous = output<void>();
}
