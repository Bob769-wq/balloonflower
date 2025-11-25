import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Dollar } from '../service/dollar';
import { Language } from '../service/language';
import { Search } from '../service/search';
import { FormGroup, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
type MenuState = 'main' | 'currency' | 'language';
interface LanguageList {
  id: number;
  language: string;
}
interface CurrencyList {
  id: number;
  currency: string;
}
interface NavList {
  id: number;
  title: string;
  link: string;
  children?: NavList[];
}
@Component({
  selector: 'app-header',
  imports: [RouterLink, ReactiveFormsModule],
  template: `
    <header class="bg-white">
      <div class="media-screen-1200:px-6 flex flex-col">
        <div
          class="py-2 px-4 media-screen-1200:p-0 media-screen-1200:mt-4 flex items-center justify-between"
        >
          <a routerLink="/" class="media-screen-1200:hidden"
            ><img src="/rwd-logo.webp" class="max-h-11 max-w-40" alt="logo"
          /></a>
          <ul class="media-screen-1200:flex px-2 gap-4 items-center hidden">
            <li class="relative">
              <i
                class="fa-solid fa-globe fa-lg hover:text-button-brown cursor-pointer"
                (click)="toggleLanguageList()"
              ></i>
              @if (isLanguageOpen()) {
                <div class="absolute top-full max-h-80 min-w-44 bg-white overflow-y-auto shadow-md">
                  <ul class="py-7 px-6">
                    @for (item of languageItem; track item.id) {
                      <li
                        class="py-2 font-semibold text-base text-lighter-gray hover:text-button-brown cursor-pointer"
                        (click)="selectLanguage(item.id)"
                      >
                        {{ item.language }}
                      </li>
                    }
                  </ul>
                </div>
              }
            </li>
            <li class="relative">
              <i
                class="fa-solid fa-dollar fa-lg hover:text-button-brown cursor-pointer"
                (click)="toggleDollar()"
              ></i>
              @if (isCurrencyOpen()) {
                <div class="absolute top-full max-h-80 min-w-32 bg-white overflow-y-auto shadow-md">
                  <ul class="py-7 px-6">
                    @for (item of currencyItem; track item.id) {
                      <li
                        class="py-2 font-semibold text-base text-lighter-gray hover:text-button-brown cursor-pointer"
                        (click)="selectDollar(item.id)"
                      >
                        {{ item.currency }}
                      </li>
                    }
                  </ul>
                </div>
              }
            </li>
          </ul>
          <ul class="flex items-center gap-4">
            <a routerLink="/user" class="hidden media-screen-1200:block">
              <i class="fa-solid fa-circle-user fa-lg hover:text-button-brown cursor-pointer"></i>
            </a>
            <li>
              <i class="fa-solid fa-cart-shopping fa-lg hover:text-button-brown cursor-pointer"></i>
            </li>
            <li class="hidden media-screen-1200:block">
              <i class="fa-solid fa-message fa-lg hover:text-button-brown cursor-pointer"></i>
            </li>
            <li
              class="media-screen-1200:flex items-center hover:text-button-brown cursor-pointer hidden"
            >
              <input
                type="text"
                disabled
                placeholder="找商品"
                class="bg-transparent border-b w-36"
              />
              <i class="fa-solid fa-magnifying-glass fa-lg" (click)="toggleSearchBar()"></i>
            </li>
            <li class="media-screen-1200:hidden cursor-pointer">
              <i class="fa-solid fa-bars fa-lg" (click)="toggleMenu()"></i>
            </li>
          </ul>
        </div>

        <div
          class="fixed inset-0 bg-black bg-opacity-50 z-40"
          [class]="isMenuOpen() ? 'opacity-100' : 'opacity-0 pointer-events-none'"
          (click)="toggleMenu()"
        ></div>
        <div
          class="fixed top-0 h-full right-0 w-72 z-50 overflow-y-auto transition-transform duration-500 bg-white"
          [class]="isMenuOpen() ? 'translate-x-0' : 'translate-x-full'"
        >
          @if (currentMenu() === 'main') {
            <form [formGroup]="form" (submit)="submit()" class="pt-6 px-6 pb-4 border-b">
              <div class="relative">
                <input
                  formControlName="searchControl"
                  type="text"
                  class="py-3 px-4 focus-within:outline-none bg-crumb-bg w-full"
                  placeholder="找商品"
                />
                <div class="absolute top-3 right-2">
                  <button type="submit">
                    <i class="fa-solid fa-magnifying-glass fa-xs" style="color: #333"></i>
                  </button>
                </div>
              </div>
            </form>
            <ul class="flex flex-col py-2 border-b">
              @for (item of navItem; track item.id) {
                @if (item.children) {
                  <li class="text-base font-semibold text-lighter-gray relative">
                    <a [routerLink]="item.link" class="block py-3 pl-6 w-full">{{ item.title }}</a>
                    <i
                      class="fa-solid fa-chevron-down absolute fa-xs top-1/2 right-4"
                      (click)="toggleSub()"
                    ></i>
                  </li>
                  <ul
                    class="overflow-hidden transition-all duration-500"
                    [class]="isSubToggle() ? 'max-h-96' : 'max-h-0'"
                  >
                    @for (child of item.children; track child.id) {
                      <li class="px-10 py-3 text-base text-lighter-gray">
                        <a [routerLink]="child.link">{{ child.title }}</a>
                      </li>
                    }
                  </ul>
                } @else {
                  <li class="text-base font-semibold text-lighter-gray">
                    <a class="block py-3 pl-6 pr-10">{{ item.title }}</a>
                  </li>
                }
              }
            </ul>
            <ul class="flex flex-col border-b py-2">
              <li class="text-base font-semibold text-lighter-gray">
                <a routerLink="/log" class="block py-3 pl-6 pr-10">會員登入</a>
              </li>
              <li class="text-base font-semibold text-lighter-gray">
                <a routerLink="/sign-in" class="block py-3 pl-6 pr-10">新用戶註冊</a>
              </li>
            </ul>
            <ul class="flex flex-col py-2">
              <li class="text-base font-semibold text-lighter-gray py-3 pl-6 cursor-pointer">
                聯絡我們
              </li>
              <li
                class="text-base font-semibold text-lighter-gray py-3 pl-6 cursor-pointer"
                (click)="switchToLanguageMenu()"
              >
                繁體中文
              </li>
              <li
                class="text-base font-semibold text-lighter-gray py-3 pl-6 cursor-pointer"
                (click)="switchToCurrencyMenu()"
              >
                $TWD
              </li>
            </ul>
          }
          @if (currentMenu() === 'currency') {
            <div class="pt-8 pb-3 px-6">
              <div
                class="flex items-center gap-4 font-semibold text-lighter-gray cursor-pointer"
                (click)="switchToMainMenu()"
              >
                <p><i class="fa-solid fa-chevron-left fa-xs"></i></p>
                <p>貨幣</p>
              </div>
            </div>
            <ul class="py-2">
              @for (item of currencyItem; track item.id) {
                <li
                  class="text-base text-lighter-gray cursor-pointer"
                  (click)="selectDollar(item.id)"
                >
                  <a class="block py-3 px-6">{{ item.currency }}</a>
                </li>
              }
            </ul>
          }
          @if (currentMenu() === 'language') {
            <div class="pt-8 pb-3 px-6">
              <div
                class="flex items-center gap-4 font-semibold text-lighter-gray cursor-pointer"
                (click)="switchToMainMenu()"
              >
                <p><i class="fa-solid fa-chevron-left fa-xs"></i></p>
                <p>語言</p>
              </div>
            </div>
            <ul class="py-2">
              @for (item of languageItem; track item.id) {
                <li
                  class="text-base text-lighter-gray cursor-pointer"
                  (click)="selectLanguage(item.id)"
                >
                  <a class="block py-3 px-6">{{ item.language }}</a>
                </li>
              }
            </ul>
          }
        </div>

        @if (isSearchOpen()) {
          <form
            (submit)="submit()"
            [formGroup]="form"
            class="fixed w-screen h-screen bg-white opacity-90 top-0 left-0 z-50 flex justify-center items-center bg-transparent"
          >
            <div class="w-1/2 flex flex-col ">
              <div class="flex justify-end mb-16 cursor-pointer hover:text-button-brown">
                <i class="fa-solid fa-x fa-2xl" (click)="toggleSearchBar()"></i>
              </div>
              <div class="relative">
                <button type="submit" class="absolute top-9 right-0 hover:text-button-brown">
                  <i class="fa-solid fa-magnifying-glass fa-2xl "></i>
                </button>
                <input
                  formControlName="searchControl"
                  type="text"
                  placeholder="找商品"
                  class="w-full py-7 font-semibold text-3xl text-center border-b text-border-gray border-border-gray focus-within:outline-none"
                />
              </div>
            </div>
          </form>
        }
        <a routerLink="/" class="media-screen-1200:flex justify-center hidden"
          ><img src="/logo.webp" alt="logo" class="max-h-24"
        /></a>
        <div class="media-screen-1200:flex justify-center hidden">
          <ul class="flex font-semibold gap-6 text-lighter-gray">
            @for (item of navItem; track item.id) {
              @if (item.children) {
                <li class="py-2 relative group">
                  <a
                    [routerLink]="item.link"
                    class="flex items-center gap-1 tracking-widest relative"
                  >
                    <span>{{ item.title }}</span>
                    <span><i class="fa-solid fa-chevron-down fa-2xs"></i></span>
                    <div
                      class="absolute top-full h-1 bg-button-brown w-full scale-x-0
                      group-hover:scale-x-100 transition-all duration-300"
                    ></div>
                  </a>
                  <ul
                    class="absolute top-full left-0 bg-white hidden group-hover:flex flex-col flex-wrap py-3 px-4 max-h-80"
                    [class.w-244]="item.children.length < 8"
                    [class.w-464]="item.children.length >= 8 && item.children.length < 15"
                    [class.w-684]="item.children.length >= 15"
                  >
                    @for (child of item.children; track child.id) {
                      <li class="flex flex-wrap">
                        <a [routerLink]="child.link" class="py-3 px-2 hover:text-button-brown">{{
                          child.title
                        }}</a>
                      </li>
                    }
                  </ul>
                </li>
              } @else {
                <li class="group py-2 flex">
                  <a [routerLink]="item.link" class="tracking-widest relative ">
                    {{ item.title }}
                    <div
                      class="absolute top-full h-1 bg-button-brown w-full scale-x-0
                      group-hover:scale-x-100 transition-all duration-300"
                    ></div>
                  </a>
                </li>
              }
            }
          </ul>
        </div>
      </div>
    </header>
  `,
  styles: ``,
})
export class Header {
  fb = inject(NonNullableFormBuilder);
  form = this.fb.group({
    searchControl: this.fb.control(''),
  });
  submit() {
    if (this.form.invalid) {
      alert('error');
      return;
    }
    const { searchControl, ...restOfControls } = this.form.getRawValue();
    const data = {
      ...restOfControls,
      searchControl: searchControl.trim(),
    };
    console.log(data);
  }
  currentMenu = signal('main');
  switchToCurrencyMenu() {
    this.currentMenu.set('currency');
  }
  switchToMainMenu() {
    this.currentMenu.set('main');
  }

  switchToLanguageMenu() {
    this.currentMenu.set('language');
  }

  isMenuOpen = signal(false);
  toggleMenu() {
    this.isMenuOpen.update((value) => !value);
    this.currentMenu.set('main');
  }

  isSubToggle = signal(false);
  toggleSub() {
    this.isSubToggle.update((value) => !value);
  }

  searchService = inject(Search);
  isSearchOpen = this.searchService.isSearchOpen;
  toggleSearchBar() {
    this.searchService.toggleSearch();
  }

  dollarService = inject(Dollar);
  isCurrencyOpen = this.dollarService.isCurrencyOpen;
  toggleDollar() {
    this.dollarService.toggleCurrency();
  }
  selectDollar(id: number) {
    this.dollarService.selectCurrency(id);
    this.isMenuOpen.set(false);
  }

  languageService = inject(Language);
  isLanguageOpen = this.languageService.isLanguageOpen;
  toggleLanguageList() {
    this.languageService.toggleLanguage();
  }
  selectLanguage(id: number) {
    this.languageService.selectLanguage(id);
    this.isMenuOpen.set(false);
  }

  languageItem: LanguageList[] = [
    { id: 1, language: 'English' },
    { id: 2, language: '繁體中文' },
  ];
  currencyItem = this.dollarService.currencyItem;
  navItem: NavList[] = [
    { id: 1, title: '🎄聖誕節花禮🎄', link: '/nav1' },
    { id: 2, title: '⭐️開幕花禮⭐️', link: '/nav2' },
    {
      id: 3,
      title: '花店推薦',
      link: '/nav3',
      children: [
        { id: 1, title: '情人花禮 { 精選 }', link: '/nav3-1' },
        { id: 2, title: '開幕花禮 { 精選 }', link: '/nav3-2' },
        { id: 3, title: '生日花禮 { 精選 }', link: '/nav3-3' },
        { id: 4, title: '畢業花禮 { 精選 }', link: '/nav3-4' },
        { id: 5, title: '告別式花禮 { 精選 }', link: '/nav3-5' },
        { id: 6, title: '母親節花禮 { 精選 }', link: '/nav3-6' },
        { id: 7, title: '父親節花禮 { 精選 }', link: '/nav3-7' },
        { id: 8, title: '中秋節花禮 { 精選 }', link: '/nav3-8' },
        { id: 9, title: '聖誕禮物 { 精選 }', link: '/nav3-9' },
      ],
    },
    {
      id: 4,
      title: '花禮品項',
      link: '/nav4',
      children: [
        { id: 1, title: '鮮花束', link: '/nav4-1' },
        { id: 2, title: '鮮花盆花', link: '/nav4-2' },
        { id: 3, title: '鮮花高架花籃', link: '/nav4-3' },
        { id: 4, title: '永生花束', link: '/nav4-4' },
        { id: 5, title: '永生花盆花 乾燥花盆花', link: '/nav4-5' },
        { id: 6, title: '永生花鐘罩藝品', link: '/nav4-6' },
        { id: 7, title: '永生花 乾燥花高架花籃', link: '/nav4-7' },
        { id: 8, title: '蘭花盆栽', link: '/nav4-8' },
        { id: 9, title: '綠植盆栽', link: '/nav4-9' },
      ],
    },
    {
      id: 5,
      title: '花材分類',
      link: '/nav5',
      children: [
        { id: 1, title: '客製花禮', link: '/nav5-1' },
        { id: 2, title: '設計師鮮花束', link: '/nav5-2' },
        { id: 3, title: '進口玫瑰花束', link: '/nav5-3' },
        { id: 4, title: '滿天星鮮花束', link: '/nav5-4' },
        { id: 5, title: '康乃馨鮮花束', link: '/nav5-5' },
        { id: 6, title: '蝴蝶蘭鮮花束', link: '/nav5-6' },
        { id: 7, title: '向日葵花束', link: '/nav5-7' },
        { id: 8, title: '鬱金香花束', link: '/nav5-8' },
        { id: 9, title: '繡球鮮花束', link: '/nav5-9' },
        { id: 10, title: '桔梗鮮花束', link: '/nav5-10' },
        { id: 11, title: '芍藥鮮花束', link: '/nav5-11' },
        { id: 12, title: '乒乓菊花束', link: '/nav5-12' },
        { id: 13, title: '飛燕花束', link: '/nav5-13' },
        { id: 14, title: '海芋花束', link: '/nav5-14' },
        { id: 15, title: '陸蓮花束', link: '/nav5-15' },
        { id: 16, title: '玫瑰百合花束', link: '/nav5-16' },
        { id: 17, title: '非洲菊/太陽菊花束', link: '/nav5-17' },
      ],
    },
    {
      id: 6,
      title: '高級訂製捧花',
      link: '/nav6',
      children: [
        { id: 1, title: '高級訂製捧花', link: '/nav6-1' },
        { id: 2, title: '鮮花捧花', link: '/nav6-2' },
        { id: 3, title: '永生花捧花', link: '/nav6-3' },
        { id: 4, title: '婚禮胸花', link: '/nav6-4' },
        { id: 5, title: '婚禮手腕花', link: '/nav6-5' },
      ],
    },
    {
      id: 7,
      title: '花藝佈置',
      link: '/nav7',
      children: [
        { id: 1, title: '活動佈置', link: '/nav7-1' },
        { id: 2, title: '結婚佈置', link: '/nav7-2' },
        { id: 3, title: '婚禮佈置', link: '/nav7-3' },
      ],
    },
    {
      id: 8,
      title: '品牌合作',
      link: '/nav8',
      children: [
        { id: 1, title: '花藝專欄', link: '/nav8-1' },
        { id: 2, title: '關於我們', link: '/nav8-2' },
      ],
    },
  ];
}
