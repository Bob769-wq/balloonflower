import { Component, input } from '@angular/core';

@Component({
  selector: 'app-description-subtitle',
  imports: [],
  template: `
    <div class="py-2.5 flex justify-center">
      <h4 class="py-2.5 font-bold text-lg text-double-border-color">{{ label() }}</h4>
    </div>
  `,
  styles: ``,
})
export class DescriptionSubtitle {
  label = input.required<string>();
}
