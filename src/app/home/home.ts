import { Component, HostListener, signal } from '@angular/core';
import { Header } from './header/header';
import { Crumb } from './crumb/crumb';
import { ProductIntro } from './product-intro/product-intro';
import { ProductDetail } from './product-detail/product-detail';
import { RelativeProducts } from './relative-products/relative-products';
import { FooterLinkSection } from './footer-link-section/footer-link-section';
import { FooterCopyrightSection } from './footer-copyright-section/footer-copyright-section';
import { Button } from './button/button';

@Component({
  selector: 'app-home',
  imports: [
    Header,
    Crumb,
    ProductIntro,
    ProductDetail,
    RelativeProducts,
    FooterLinkSection,
    FooterCopyrightSection,
    Button,
  ],
  template: `
    <app-header />
    <div class="bg-main-bg">
      <div class="max-w-1110 mx-auto">
        <app-crumb />
        <app-product-intro />
        <app-product-detail />
      </div>
      <div class="max-w-1174 mx-auto">
        <app-relative-products />
      </div>
    </div>
    <app-footer-link-section />
    <app-footer-copyright-section />

    <div
      class="media-screen-1200:block hidden"
      [class]="isScrolled() ? 'fixed top-4 right-[5%] z-40' : 'hidden'"
    >
      <app-button label="加入購物車"></app-button>
    </div>
    <div [class]="backToTop() ? 'fixed right-8 bottom-40' : 'hidden'">
      <div
        class="w-10 h-10 bg-crumb-bg flex items-center justify-center cursor-pointer"
        (click)="scrollToTop()"
      >
        <i class="fa-solid fa-arrow-up"></i>
      </div>
    </div>
  `,
  styles: ``,
})
export class Home {
  backToTop = signal(false);
  isScrolled = signal(false);
  @HostListener('window:scroll')
  onWindowScroll() {
    if (window.scrollY > 870) {
      this.isScrolled.set(true);
    } else this.isScrolled.set(false);
    if (window.scrollY > 200) {
      this.backToTop.set(true);
    } else this.backToTop.set(false);
  }
  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}
