import { Component } from '@angular/core';
import { Button } from '../button/button';
interface ImgList {
  id: number;
  img: string;
  title: string;
}
@Component({
  selector: 'app-product-intro',
  imports: [Button],
  template: `
    <div class="media-screen-992:pt-14 max-w-5xl mx-auto">
      <div
        class="flex flex-col px-10 media-screen-992:items-center media-screen-1073:items-start media-screen-1073:flex-row media-screen-1073:justify-center gap-10"
      >
        <div class="media-screen-992:w-515 flex gap-2 ">
          <div class="flex flex-col gap-2">
            @for (item of imgItem; track item.id) {
              <div class="w-20 h-28">
                <img [src]="item.img" class="w-full h-full object-cover" [alt]="item.title" />
              </div>
            }
          </div>
          <div class="w-full">
            <img
              src="/product-intro/product1-1.webp"
              class="aspect-square w-full h-full"
              alt="product1"
            />
          </div>
        </div>
        <div class="media-screen-992:w-400">
          <h1 class="font-bold text-4xl mb-4">純白桔梗鮮花束</h1>
          <p class="text-sm pb-3.5 border-b">
            桔梗花，有一個名字叫無刺玫瑰，它的花語是“我對這個世界充滿戒心，但在你面前我願意卸下所有防備擁抱你"<br />
            會有一個人捧著一束洋桔梗站在你面前對你說<br />
            「我喜歡你，你喜歡花，但是玫瑰有刺我怕傷了你的手，<br />
            所以我帶了桔梗，永恆不變的愛是我喜歡你的誠意，沒有刺的玫瑰！」<br />
            下次見面記得送一束洋桔梗給最親愛的朋友！<br /><br />
            花期｜四季
          </p>
          <hr class="border-t border-transparent" />
          <h2 class="text-xl font-semibold leading-8 mb-5">NT$2,600</h2>
          <div class="flex justify-center mb-2.5">
            <div class="flex w-36">
              <button><i class="fa-solid fa-minus"></i></button>
              <input
                type="text"
                value="1"
                class="bg-transparent px-3 py-1.5 text-center w-full outline-none focus-within:outline-none"
                maxlength="5"
              />
              <button><i class="fa-solid fa-plus"></i></button>
            </div>
          </div>
          <div class="my-2.5 border">
            <div class="px-4 py-3 bg-gray-for-plus-background border-b">
              <p class="text-xs text-lighter-gray ">以優惠價加購商品</p>
            </div>
            <div class="p-4">
              <div class="flex gap-4">
                <div><input type="checkbox" name="" id="" /></div>
                <div class="w-[4.5rem] h-[4.5rem]">
                  <img
                    src="/product-intro/prodcut1-3.webp"
                    class="w-full h-full object-cover"
                    alt="product"
                  />
                </div>
                <div class="flex flex-col">
                  <h3 class="text-xs font-semibold mb-2">奶油永生花卡片</h3>
                  <div class="flex w-36 mb-2.5">
                    <button><i class="fa-solid fa-minus"></i></button>
                    <input
                      type="text"
                      value="0"
                      class="bg-transparent px-3 py-1.5 text-center w-full outline-none focus-within:outline-none"
                      maxlength="5"
                    />
                    <button><i class="fa-solid fa-plus"></i></button>
                  </div>
                  <p class="text-button-brown font-semibold text-xs">優惠價 NT$200</p>
                </div>
              </div>
            </div>
          </div>
          <app-button label="加入購物車" />
        </div>
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductIntro {
  imgItem: ImgList[] = [
    { id: 1, img: '/product-intro/product1-1.webp', title: 'product1' },
    { id: 2, img: '/product-intro/product1-2.webp', title: 'product2' },
  ];
}
