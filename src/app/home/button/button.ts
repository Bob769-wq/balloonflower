import { Component, input } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  template: `
    <div class="text-center min-w-44">
      <button class="text-white bg-button-brown w-full  py-3 px-8 hover:bg-white">
        {{ label() }}
      </button>
    </div>
  `,
  styles: ``,
})
export class Button {
  label = input.required<string>();
}
