import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
interface ProductCard {
  id: number;
  title: string;
  price: string;
  link: string;
  img1: string;
  img2?: string;
  tag1?: string;
  tag2?: string;
  isTag?: boolean;
}
@Component({
  selector: 'app-relative-product-content',
  imports: [RouterLink],
  template: `
    <a [routerLink]="product().link" class="flex flex-col pb-4 group">
      <div class="aspect-[3/4] relative mb-4">
        @if (product().img2) {
          <img
            [src]="product().img1"
            [alt]="product().title"
            class="absolute inset-0 w-full h-full object-cover group-hover:opacity-0 duration-300"
          />
          <img
            [src]="product().img2"
            [alt]="product().title"
            class="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        } @else {
          <img
            [src]="product().img1"
            [alt]="product().title"
            class="absolute inset-0 w-full h-full object-cover"
          />
        }
        @if (product().isTag) {
          <div class="absolute left-0 top-0 text-white bg-button-brown text-2xs py-1 px-4">
            @if (product().tag1) {
              {{ product().tag1 }}
            } @else {
              {{ product().tag2 }}
            }
          </div>
        }
      </div>
      <h3 class="mb-1 text-lg text-center">{{ product().title }}</h3>
      <h4 class="text-center font-semibold text-golden-text">{{ product().price }}</h4>
    </a>
  `,
  styles: ``,
})
export class RelativeProductContent {
  product = input.required<ProductCard>();
}
