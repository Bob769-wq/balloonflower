import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RelativeProductContent } from './relative-product-content/relative-product-content';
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
  selector: 'app-relative-products',
  imports: [RouterLink, RelativeProductContent],
  template: `
    <div class="mt-10 px-5 md:px-10 media-screen-992:px-20 bg-gray-for-relative-product">
      <h3 class="pt-9 pb-10 text-center text-lg font-semibold">相關產品</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-x-2.5 gap-y-5">
        @for (item of productItem; track item.id) {
          <app-relative-product-content [product]="item" />
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class RelativeProducts {
  productItem: ProductCard[] = [
    {
      id: 1,
      title: '小小花園 鬱金香花束',
      img1: '/relative-products/product1-1.webp',
      link: '/product1',
      price: 'NT$2,600 ~ NT$3,600',
    },
    {
      id: 2,
      title: '奶油 佛朗鮮花束',
      img1: '/relative-products/product2-1.webp',
      img2: '/relative-products/product2-2.webp',
      link: '/product2',
      price: 'NT$2,000',
    },
    {
      id: 3,
      title: '白白美美的小姊姊鬱金香花束',
      img1: '/relative-products/product19-1.webp',
      link: '/product3',
      price: 'NT$3,000',
    },
    {
      id: 4,
      title: '仙女綻放永生花束 / Ｓ / 【七夕限定】',
      img1: '/relative-products/product11-1.webp',
      img2: '/relative-products/product11-2.webp',
      link: '/product4',
      price: 'NT$1,980',
    },
    {
      id: 5,
      title: '【限量1束】 蝴蝶與多朵紅玫瑰永生花束 / XL /',
      img1: '/relative-products/product8-1.webp',
      link: '/product5',
      price: 'NT$8,000',
    },
    {
      id: 6,
      title: 'Purity ! 知更鳥繡球鮮花束',
      img1: '/relative-products/product3-1.webp',
      img2: '/relative-products/product3-2.webp',
      link: '/product6',
      price: 'NT$3,200',
    },
    {
      id: 7,
      title: '晨露粉玫瑰鮮花束',
      img1: '/relative-products/product4-1.webp',
      img2: '/relative-products/product4-2.webp',
      link: '/product7',
      price: 'NT$2,500 ~ NT$5,400',
    },
    {
      id: 8,
      title: '蝴蝶與簡約的愛 進口紅玫瑰 鮮花束',
      img1: '/relative-products/product5-1.webp',
      img2: '/relative-products/product5-2.webp',
      link: '/product8',
      price: 'NT$4,000 ~ NT$9,000',
    },
    {
      id: 9,
      title: '【限定玫瑰】迷你雪地玫瑰鮮花束 ( 限自取/黑貓宅配)',
      img1: '/relative-products/product6-1.webp',
      isTag: true,
      tag1: '限門市自取/黑貓宅配',
      link: '/product9',
      price: 'NT$1,300 ~ NT$1,800',
    },
    {
      id: 10,
      title: '經典玫瑰永生花束 / M /',
      img1: '/relative-products/product7-1.webp',
      img2: '/relative-products/product7-2.webp',
      link: '/product10',
      price: 'NT$2,500',
    },
    {
      id: 11,
      title: '害羞的小姊姊鬱金香花束',
      img1: '/relative-products/product9-1.webp',
      link: '/product11',
      price: 'NT$2,500 ~ NT$4,500',
    },
    {
      id: 12,
      title: '愛馬仕橘盆花 鮮花盆花 開幕花禮',
      isTag: true,
      tag2: '開幕爆款',
      img1: '/relative-products/product10-1.webp',
      img2: '/relative-products/product10-2.webp',
      link: '/product12',
      price: 'NT$2,980',
    },
    {
      id: 13,
      title: '20朵Russia・俄式浪漫玫瑰鮮花束',
      img1: '/relative-products/product12-1.webp',
      img2: '/relative-products/product12-2.webp',
      link: '/product13',
      price: 'NT$5,400',
    },
    {
      id: 14,
      title: '咖啡復古玫瑰花束',
      img1: '/relative-products/product13-1.webp',
      img2: '/relative-products/product13-2.webp',
      link: '/product14',
      price: 'NT$3,800 ~ NT$15,000',
    },
    {
      id: 15,
      title: '【限定玫瑰】頂級進口紅玫瑰鮮花束',
      img1: '/relative-products/product14-1.webp',
      img2: '/relative-products/product14-2.webp',
      link: '/product15',
      price: 'NT$2,500 ~ NT$6,000',
    },
    {
      id: 16,
      title: '粉嫩氣質 鮮花高架花籃 開幕花籃',
      img1: '/relative-products/product15-1.webp',
      link: '/product16',
      price: 'NT$4,800 ~ NT$5,000',
    },
    {
      id: 17,
      title: '【限定玫瑰】雪地玫瑰鮮花束 - 冰晶紅/晶銀白',
      img1: '/relative-products/product16-1.webp',
      img2: '/relative-products/product16-2.webp',
      link: '/product17',
      price: 'NT$2,600 ~ NT$6,000',
    },
    {
      id: 18,
      title: '雲朵花園鮮花束',
      img1: '/relative-products/product17-1.webp',
      img2: '/relative-products/product17-2.webp',
      link: '/product18',
      price: 'NT$3,600 ~ NT$4,600',
    },
    {
      id: 19,
      title: '清新感盆花 鮮花盆花 開幕花禮',
      img1: '/relative-products/product18-1.webp',
      link: '/product19',
      price: 'NT$2,980',
    },
    {
      id: 20,
      title: '第一個清晨・晨曦白玫瑰花束',
      img1: '/relative-products/product20-1.webp',
      img2: '/relative-products/product20-2.webp',
      link: '/product20',
      price: 'NT$3,400 ~ NT$5,400',
    },
  ];
  protected readonly isFinite = isFinite;
}
