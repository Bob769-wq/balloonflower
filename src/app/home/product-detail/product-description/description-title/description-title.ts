import { Component, input } from '@angular/core';

@Component({
  selector: 'app-description-title',
  imports: [],
  template: `
    <div class="py-2.5">
      <h2 class="py-2.5 bg-description-brown text-description-white text-center text-xl">
        {{ label() }}
      </h2>
    </div>
  `,
  styles: ``,
})
export class DescriptionTitle {
  label = input.required<string>();
}
