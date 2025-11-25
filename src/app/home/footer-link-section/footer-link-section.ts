import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dollar } from '../service/dollar';
import { Language } from '../service/language';
interface LinkList {
  id: number;
  title: string;
  link?: string;
}
interface ImgList {
  id: number;
  img: string;
  title: string;
}

@Component({
  selector: 'app-footer-link-section',
  imports: [RouterLink],
  template: `
    <div class="bg-white">
      <div class="max-w-1174 mx-auto pt-7 px-8">
        <div class="grid md:grid-cols-4 text-center">
          <div class="p-4">
            <h3 class="text-footer-list font-bold text-lg">TiffenyFlower台中花店</h3>
          </div>
          <div class="p-4">
            <h3 class="text-footer-list font-bold text-lg">關於我們</h3>
            <ul class="text-footer-list mt-5">
              @for (item of aboutItem; track item.id) {
                <li>
                  <a [routerLink]="item.link">{{ item.title }}</a>
                </li>
              }
            </ul>
          </div>
          <div class="p-4">
            <h3 class="text-footer-list font-bold text-lg">顧客服務</h3>
            <ul class="text-footer-list mt-5">
              @for (item of serviceItem; track item.id) {
                <li>
                  <a [routerLink]="item.link">{{ item.title }}</a>
                </li>
              }
            </ul>
          </div>
          <div class="p-4">
            <h3 class="text-footer-list font-bold text-lg">聯絡我們</h3>
            <ul class="text-footer-list mt-5 break-words">
              <li><a routerLink="/phone">電話／04-22950495</a></li>
              <li>
                時間／<br />
                Mon-Fri 09:00-21:00<br />
                Sat-Sun 09:00-18:00
              </li>
              <li><a routerLink="/mail">電郵／<br>tiffenyflowerdesign@gmail.com</a></li>
              <li><a routerLink="/address">地址／台中市西屯區中清路二段207號</a></li>
            </ul>
            <ul class="mt-5 flex gap-1 justify-center text-footer-list">
              @for (item of iconItem;track item.id){
                <li><a [routerLink]="item.link"><i [class]="item.title"></i></a></li>
              }
            </ul>
          </div>
        </div>
        <div class="border-b py-4 flex gap-1">
          @for (item of imgItem; track item.id) {
            <img [src]="item.img" class="w-16" [alt]="item.title">
          }
        </div>
        <div class="py-7 flex gap-5">
          <div class="flex items-center gap-0.5 hover:text-button-brown cursor-pointer relative" (click)="toggleDollar()">
            <span>{{dollarService.selectedCurrency()}}</span>
            <span><i class="fa-solid fa-chevron-down fa-xs"></i></span>
            @if (isCurrencyOpen()) {
              <div class="absolute top-full max-h-72 min-w-32 bg-white overflow-y-auto shadow-md">
                <ul class="py-7 px-6">
                  @for (item of currencyItem; track item.id) {
                    <li
                      class="py-2 font-semibold text-base text-lighter-gray hover:text-button-brown cursor-pointer"
                      (click)="selectDollar(item.id); $event.stopPropagation()"
                    >
                      {{ item.currency }}
                    </li>
                  }
                </ul>
              </div>
            }
          </div>
          <div class="flex items-center gap-0.5 hover:text-button-brown cursor-pointer relative"  (click)="toggleLanguageList()">
           <i class="fa-solid fa-globe fa-lg"></i>
            <span>{{languageService.selectedLanguage()}}</span>
            <span><i class="fa-solid fa-chevron-down fa-xs"></i> </span>
            @if (isLanguageOpen()) {
              <div class="absolute top-full max-h-80 min-w-44 bg-white overflow-y-auto shadow-md">
                <ul class="py-7 px-6">
                  @for (item of languageItem; track item.id) {
                    <li
                      class="py-2 font-semibold text-base text-lighter-gray hover:text-button-brown cursor-pointer"
                      (click)="selectLanguage(item.id); $event.stopPropagation()"
                    >
                      {{ item.language }}
                    </li>
                  }
                </ul>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
    <div class="md:hidden h-11 bg-gray-for-relative-product"></div>
  `,
  styles: ``,
})
export class FooterLinkSection {
  dollarService = inject(Dollar);
  isCurrencyOpen = this.dollarService.isCurrencyOpen;
  toggleDollar() {
    this.dollarService.toggleCurrency();
  }
  selectDollar(id: number) {
    this.dollarService.selectCurrency(id);
  }

  languageService = inject(Language);
  isLanguageOpen = this.languageService.isLanguageOpen;
  toggleLanguageList() {
    this.languageService.toggleLanguage();
  }
  selectLanguage(id: number) {
    this.languageService.selectLanguage(id);
  }

  currencyItem = this.dollarService.currencyItem;

  aboutItem: LinkList[] = [
    { id: 1, title: '品牌故事', link: '/about1' },
    { id: 2, title: '花藝故事', link: '/about2' },
  ];
  serviceItem: LinkList[] = [
    { id: 1, title: '常見問題', link: '/service1' },
    { id: 2, title: '運送政策', link: '/service2' },
    { id: 3, title: '退換貨方式', link: '/service3' },
    { id: 4, title: '條款與細則', link: '/service4' },
  ];
  iconItem: LinkList[] = [
    { id: 1, title: 'fa-brands fa-facebook fa-2xl', link: '/facebook' },
    { id: 2, title: 'fa-brands fa-square-instagram fa-2xl', link: '/instagram' },
    { id: 3, title: 'fa-brands fa-line fa-2xl', link: '/line' },
  ];
  imgItem: ImgList[] = [
    { id: 1, title: 'visa', img: '/visa.svg' },
    { id: 2, title: 'master', img: '/master.svg' },
    { id: 3, title: 'jcb', img: '/jcb.svg' },
    { id: 4, title: 'apple-pay', img: '/apple_pay.svg' },
  ];
  languageItem = this.languageService.languageItem;
}
