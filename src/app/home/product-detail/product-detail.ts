import { Component } from '@angular/core';
import { ProductDescription } from './product-description/product-description';
import { KnowMore } from './know-more/know-more';
import { Delivery } from './delivery/delivery';
import { MatTab, MatTabGroup } from '@angular/material/tabs';

@Component({
  selector: 'app-product-detail',
  imports: [ProductDescription, KnowMore, Delivery, MatTab, MatTabGroup],
  template: `
    <div class="mt-24 px-4 media-screen-992:px-14">
      <mat-tab-group animationDuration="0">
        <mat-tab label="商品描述"> <app-product-description /></mat-tab>
        <mat-tab label="了解更多"> <app-know-more /></mat-tab>
        <mat-tab label="送貨及付款方式"> <app-delivery /></mat-tab>
      </mat-tab-group>
      <!--      <div class="grid grid-cols-3 place-items-center text-lg font-bold">-->
      <!--        &lt;!&ndash;        <div>商品描述</div>&ndash;&gt;-->
      <!--        &lt;!&ndash;        <div>了解更多</div>&ndash;&gt;-->
      <!--        &lt;!&ndash;        <div>送貨及付款方式</div>&ndash;&gt;-->
      <!--      </div>-->
    </div>
  `,
  styles: ``,
})
export class ProductDetail {}
