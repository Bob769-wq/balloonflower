import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface CrumbList {
  id: number;
  title: string;
  link: string;
}
@Component({
  selector: 'app-crumb',
  imports: [RouterLink],
  template: `
    <div class="mb-5">
      <div class="bg-crumb-bg px-8 py-2.5">
        <ul class="flex items-center text-xs gap-2.5">
          @for (item of crumbItem; track item.id; let last = $last) {
            <li [class]="last ? 'text-gray-text' : ' text-golden-text font-bold'">
              <a [routerLink]="item.link">{{ item.title }}</a>
            </li>
            @if (!last) {
              <i class="fa-solid fa-chevron-right fa-sm"></i>
            }
          }
        </ul>
      </div>
    </div>
  `,
  styles: ``,
})
export class Crumb {
  crumbItem: CrumbList[] = [
    { id: 1, title: '全部商品', link: '/crumb1' },
    { id: 2, title: '鮮花束', link: '/crumb2' },
    { id: 3, title: '設計師鮮花束', link: '/crumb3' },
  ];
}
