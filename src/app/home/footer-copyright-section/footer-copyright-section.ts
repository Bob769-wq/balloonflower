import { Component, HostListener, signal } from '@angular/core';
import { Button } from '../button/button';
interface LinkList {
  id: number;
  title: string;
  link: string;
}
interface IntroParagraph {
  id: number;
  description: string;
}

@Component({
  selector: 'app-footer-copyright-section',
  imports: [Button],
  template: `
    <div class="bg-white py-5">
      <div class="flex flex-col items-center text-xs gap-1.5 text-footer-list font-bold">
        @for (item of introItem; track item.id) {
          <p>{{ item.description }}</p>
        }
      </div>
      <div class="mt-10 flex flex-col items-center gap-1.5 text-footer-list text-xs">
        <div class="flex gap-0.5 flex-wrap justify-center">
          @for (item of linkItem; track item.id; let last = $last) {
            <a>{{ item.title }}</a>
            @if (!last) {
              <span>/</span>
            }
          }
        </div>
        <p>- 蒂芙藝術有限公司 -</p>
        <p>-90519217 -</p>
        <p>Copyright© 2023 TiffenyFlower</p>
      </div>
    </div>
    <div class="h-6 bg-button-brown"></div>
    <div class="fixed bottom-6 right-4 z-50">
      <div class="flex items-center gap-7">
        <div class="bg-white py-2 px-2.5 relative shadow-md rounded-md">
          <p>詢問花禮</p>
          <div class="absolute -right-1 top-1/2 w-2 h-2 bg-white rotate-45"></div>
        </div>
        <div
          class="bg-white flex items-center justify-center w-14 h-14 rounded-full border-8 border-primary-green"
        >
          <i
            class="fa-brands fa-line bg-transparent"
            style="color:rgb(0,195,0); font-size: 42px;"
          ></i>
        </div>
      </div>
    </div>
    <div
      class="fixed bottom-0 left-0 right-0 z-40 md:hidden"
      [class]="isScrolled() ? 'block' : 'hidden'"
    >
      <app-button label="加入購物車" />
    </div>
  `,
  styles: ``,
})
export class FooterCopyrightSection {
  isScrolled = signal(false);
  @HostListener('window:scroll')
  onWindowScroll() {
    if (window.scrollY > 870) {
      this.isScrolled.set(true);
    } else this.isScrolled.set(false);
  }
  introItem: IntroParagraph[] = [
    { id: 1, description: '台中花店- Tiffeny Flower 是一間高級訂製花店、空間美學品牌。' },
    {
      id: 2,
      description:
        '提供的服務有：鮮花、永生花、乾燥花、新娘捧花、開幕花籃、追思花籃、時尚花藝設計。',
    },
    { id: 3, description: '除了與各大國際精品、飯店合作專屬客製企業花禮，' },
    {
      id: 4,
      description:
        '於情人節、母親節、畢業季、聖誕節、喬遷入新居、開幕場合、表演獻花、過年送禮，為您製作別出心裁的花藝商品，',
    },
    { id: 5, description: '並提供全台灣宅配花禮、代客送花的服務。' },
  ];

  linkItem: LinkList[] = [
    { id: 1, title: '台中花店', link: '/' },
    { id: 2, title: '乾燥花', link: '/' },
    { id: 3, title: '永生花', link: '/' },
    { id: 4, title: '鮮花', link: '/' },
    { id: 5, title: '開幕花籃', link: '/' },
    { id: 6, title: '情人節花束', link: '/' },
    { id: 7, title: '母親節花禮', link: '/' },
    { id: 8, title: '畢業花束', link: '/' },
    { id: 9, title: '新年花禮', link: '/' },
  ];
}
