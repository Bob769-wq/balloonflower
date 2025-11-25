import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DescriptionTitle } from './description-title/description-title';
import { DescriptionSubtitle } from './description-subtitle/description-subtitle';
interface True {
  id: number;
  title: string;
}
interface Spec {
  id: number;
  title: string;
  link?: string;
  description: string;
}
interface Method {
  id: number;
  title: string;
  description: string;
}
interface Know {
  id: number;
  title: string;
  children?: Know[];
}
interface FreshMethod {
  id: number;
  description: string;
}
@Component({
  selector: 'app-product-description',
  imports: [RouterLink, DescriptionTitle, DescriptionSubtitle],
  template: `
    <div class="mt-9">
      <div class="p-2.5 border-double border-double-border-color border-4 mb-5">
        <h2 class="text-center text-xl pt-2.5 pb-5">✦ 花禮推薦真心話 ✦</h2>
        <div class="text-center text-sm pb-6">
          @for (item of trueItem; track item.id) {
            <p class="leading-loose">{{ item.title }}</p>
          }
        </div>
      </div>
      <div class="rounded-xl bg-description-white ">
        <app-description-title label="✦ 商品規格 ✦" />
        <div class="py-2.5">
          <div class="flex flex-col gap-5">
            @for (item of specItem; track item.id) {
              <div class="flex gap-10 items-center px-5">
                <h3 class="py-1.5 px-2 w-16 text-center bg-golden-text text-white text-base">
                  {{ item.title }}
                </h3>
                @if (item.link) {
                  <a class="text-button-brown" [routerLink]="item.link">{{ item.description }}</a>
                } @else {
                  <p>{{ item.description }}</p>
                }
              </div>
            }
          </div>
          <div class="flex gap-10 items-center mt-5 px-5">
            <h3 class="py-1 px-2 w-16 text-center bg-golden-text text-white text-base">場合</h3>
            <div class="flex items-center">
              <a routerLink="/birthday" class="text-button-brown">生日花禮</a> 、
              <a routerLink="/valentine" class="text-button-brown">情人花禮</a> 、
              <a routerLink="/graduation" class="text-button-brown">畢業花禮</a>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-5">
        <app-description-title label="✦ 花禮保養 ✦" />
        <app-description-subtitle label="【鮮花保養】照顧基本功" />
        <p class="leading-loose">
          鮮花最佳觀賞期限約3~7天，但花材會因天候環境和人為因素而影響其保存天數。<span
            class="text-primary-red"
            >請勿直曬太陽，置於陰涼通風處、氣房內。</span
          >
        </p>
        <div class="my-5">
          <img src="/description/description1.webp" class="max-w-full" alt="first" />
        </div>
        <div class="leading-loose">
          <p><strong>鮮花盆花保養方式</strong></p>
          <p>
            內有花藝海綿花禮，每隔1-2天處注入清水即可，避免直接在花瓣上澆水；投瓶花裡維持盆內清水八分滿，可每天修剪花莖、清洗花瓶、更換清水。
          </p>
          <p><strong>鮮花花束保養方式</strong></p>
          <ul class="list-disc pl-10 mb-2.5">
            @for (item of freshItem; track item.id) {
              <li>{{ item.description }}</li>
            }
          </ul>
          <a routerLink="/more" class="text-button-brown">>> 更多鮮花保養小知識 </a>
        </div>

        <app-description-subtitle label="【永生花保養、乾燥花保養】照顧基本功" />
        <p class="leading-loose">永生花、乾燥花最佳觀賞期為1~3年，若依造下列步驟可以保存更久。</p>
        <div class="my-5">
          <img src="/description/description2.webp" class="max-w-full" alt="second" />
        </div>
        <div class="leading-loose mb-5">
          @for (item of methodItem; track item.id) {
            <p>
              <strong>{{ item.title }}</strong>
            </p>
            <p>{{ item.description }}</p>
          }
          <a routerLink="/more" class="text-button-brown">>> 更多鮮花保養小知識 </a>
        </div>
      </div>
      <div class="mb-5">
        <app-description-title label="✦ 心意卡片 ✦" />
        <p>每組花禮均附上1張免費卡片，提供卡片代打需求。</p>
        <div class="my-5"><img src="/description/description3.webp" alt="third" /></div>
        <app-description-subtitle label="免費公版卡片 ( 限字 30 內 )" />
        <p class="leading-loose">
          <a class="text-button-brown">Tiffeny Flower 台中花店 </a
          >提供附贈開幕賀卡(如上圖)，請於訂購流程中，卡片欄位填寫開幕賀詞內文喔！
        </p>
        <app-description-subtitle label="加價購永生花卡片 ( 限字 150字 內 )" />
        <p class="leading-loose ">
          送給朋友或另一半的的悄悄話，建議可以買永生花卡，開幕花禮不建議使用！
        </p>
      </div>
      <div>
        <app-description-title label="✦ 為什麼選擇 Tiffeny Flower ✦" />
        <img src="/description/description4.webp" class="max-w-full" alt="fourth" />
        <div class="my-5 flex flex-col gap-5">
          <div class="leading-loose">
            <p>
              <a routerLink="/home" class="text-button-brown font-bold"
                >Tiffeny Flower 頂級玫瑰專賣店</a
              >
              為台灣少數超過30年花藝店。
            </p>
            <p>
              與時俱進現代花藝美學以及經典優雅花藝風格，擁有著經驗豐富的設計師以及專業的花藝客服人員。
            </p>
            <p>
              除了<a routerLink="/taichung" class="text-button-brown font-bold">在台中花店</a
              >中擁有近千則 5星評論口碑，也服務全台各地宅配花禮。
            </p>
            <p>
              為眾多國際品牌指定花禮廠商，製作許多知名百貨 VIP
              週花，也積極於各種跨界合作，與不同產業推出聯名花禮。
            </p>
          </div>
          <div class="leading-loose">
            <p>除此之外，我們的進口玫瑰也提供多種顏色、品種，</p>
            <p>
              也專精於進口玫瑰花禮的製作、擁有花店獨家永生花製作、渲染手法！讓每個花禮朵朵綻放，朵朵高雅。
            </p>
            <p>
              在眾多台灣節慶中 (<a routerLink="/" class="text-button-brown font-bold">情人節花禮</a
              >、<a routerLink="/" class="text-button-brown font-bold">母親節花禮</a>、<a
                routerLink="/"
                class="text-button-brown font-bold"
                >畢業花禮</a
              >、<a routerLink="/" class="text-button-brown font-bold">聖誕花禮</a>、<a
                routerLink="/"
                class="text-button-brown font-bold"
                >春節新年花禮</a
              >、<a>開幕花禮</a>) 擁有著不同客群以及不同好口碑！
            </p>
            <p>
              <a routerLink="/" class="text-button-brown font-bold">Tiffeny Flower 台中花店 </a
              >值得成為您專屬的人生花店。
            </p>
          </div>
        </div>
      </div>

      <app-description-title label="✦ 購買須知 ✦" />
      <p class="leading-loose text-primary-red">
        <strong>【注意事項】務必閱讀，下單視同接受</strong>
      </p>
      <div class="flex flex-col gap-5">
        @for (item of knowItem; track item.id) {
          <div class="leading-loose">
            <p>
              <strong>{{ item.title }}</strong>
            </p>
            @if (item.children) {
              @for (child of item.children; track child.id) {
                <p>{{ child.title }}</p>
              }
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class ProductDescription {
  trueItem: True[] = [
    { id: 1, title: '每次朋友生日，小編都會送上一束桔梗花束。' },
    { id: 2, title: '我們花店用的桔梗更是知名的「順豐桔梗」。' },
    { id: 3, title: '每一隻都有很多花頭、每朵都很純淨飽滿。' },
    { id: 4, title: '小編最喜歡的花就是桔梗花了！' },
  ];
  specItem: Spec[] = [
    { id: 1, title: '尺寸', description: '40X40 / 寬高' },
    { id: 2, title: '種類', description: '鮮花束', link: '/fresh' },
    { id: 3, title: '花材', description: '進口桔梗/洋桔梗、尤加利葉/當季新鮮葉材' },
  ];
  freshItem: FreshMethod[] = [
    {
      id: 1,
      description:
        ' 可將包裝拆除，投入適合花花瓶，並注入八分水，將會在水中的葉片去除避免腐爛，建議每天修剪花莖、清洗花瓶、更換清水。',
    },
    { id: 2, description: '維持包裝，可每天將清水注入花束內維持基本水量。' },
    { id: 3, description: '水位越高越好，會讓花莖更加吸水飽滿。' },
  ];

  methodItem: Method[] = [
    {
      id: 1,
      title: '永生花保存環境需乾燥',
      description:
        '由於永生花的工藝特性，濕度高會導致永生花裡面的保鮮液滲透出來，因此須保持環境乾燥，一般只要密封或放少量乾燥劑即可，但也不可過度乾燥。會導致花材變脆。',
    },
    {
      id: 2,
      title: '永生花保存避免陽光直射',
      description: '永生花的存放須避免陽光直射，否則會導致永生花出現掉色的情況。',
    },
  ];
  knowItem: Know[] = [
    {
      id: 1,
      title: '1. 若有希望配送時段(上午 或 下午)，請【訂單備註】；司機配送時間 11:00 - 18:00 。',
      children: [
        { id: 1, title: '❗18:00後下單，若需求時間為 隔天 需要配送，請務必先詢問官方客服' },
        {
          id: 2,
          title: '❗有「特殊時段」需求請私訊LINE@，建議選門市自取 叫UBER來取花！運費更便宜',
        },
      ],
    },
    { id: 2, title: '2. 部分配花材有季節性，會以當季鮮花做類似搭配不另行通知' },
    {
      id: 3,
      title: '3. 花禮均為訂製商品，不適用網路七天鑑賞期',
      children: [
        {
          id: 1,
          title: '一旦「支付訂單金額」，訂單即成立，設計師將直接與花農訂購花材，無法取消訂單/退款',
        },
        {
          id: 2,
          title:
            '◎ 所有花藝商品為客製化商品，不適用消費者保護法第十九條七日猶豫期間規定，請確認您的需求後再下單購買',
        },
        { id: 3, title: '◎ 花禮訂單價格均包含「10%訂單服務費」，只要一收到款項，服務即刻產生' },
        {
          id: 4,
          title:
            '◎ 如遇收花人不在，也無法聯繫上，無人可代收，花禮將送回花店，並通知訂購者，重新支付運費配送或來店自取',
        },
        { id: 5, title: '＊商家將保有最終決定權利＊' },
      ],
    },
    { id: 4, title: '4.要成品照請主動通知，我們才會拍攝。否則僅會提供簽單照片。' },
    {
      id: 5,
      title: '5.為了完整傳達心意，若無備註『匿名配送』，我們都會顯示『訂購人』',
    },
  ];
}
