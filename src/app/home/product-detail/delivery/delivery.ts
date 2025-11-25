import { Component } from '@angular/core';
interface Deliver {
  id: number;
  title: string;
  children?: Deliver[];
}
@Component({
  selector: 'app-delivery',
  imports: [],
  template: `
    <div class="mt-4">
      <div class="grid md:grid-cols-2 text-center">
        @for (item of deliveryItem; track item.id) {
          <div class="px-4">
            <h3 class="py-5 font-semibold text-lg">{{ item.title }}</h3>
            <ul class="flex flex-col gap-1">
              @for (child of item.children; track child.id) {
                <li>{{ child.title }}</li>
              }
            </ul>
          </div>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class Delivery {
  deliveryItem: Deliver[] = [
    {
      id: 1,
      title: '送貨方式',
      children: [
        { id: 1, title: '門市自取 ( 建議自取 )' },
        { id: 2, title: '運費配送 - 西屯區、北屯區、南屯區、東區、西區、北區、中區、南區' },
        { id: 3, title: '運費配送 - 豐原區、大里區、太平區、大雅區、潭子區' },
        { id: 4, title: '運費配送 - 沙鹿區、烏日區 、神岡區、龍井區 、霧峰區' },
        { id: 5, title: '運費配送 - 清水區、梧棲區' },
        { id: 6, title: '運費另報 - 大甲、大肚、后里、新社、東勢、大安、谷關、石岡、外埔\n' },
        { id: 7, title: '運費另報 - 外縣市大型花禮（高架花籃/33朵以上玫瑰花束）' },
        { id: 8, title: '外縣黑貓宅配 (建議提前收貨！請勿備註時段)' },
      ],
    },
    {
      id: 2,
      title: '付款方式',
      children: [
        { id: 1, title: 'Apple Pay' },
        { id: 2, title: 'LINE Pay' },
        { id: 3, title: '信用卡 | Credit Card' },
        { id: 4, title: '網路轉帳 | Local Bank Transfer (請5分鐘內完付款，否則訂單會自動取消)' },
      ],
    },
  ];
}
