import { computed, Injectable, signal } from '@angular/core';
interface CurrencyList {
  id: number;
  currency: string;
}
@Injectable({
  providedIn: 'root',
})
export class Dollar {
  isCurrencyOpen = signal(false);
  toggleCurrency() {
    this.isCurrencyOpen.update((value) => !value);
  }

  selectedCurrencyId = signal(4);
  selectedCurrency = computed(() => {
    const currency = this.currencyItem.find((item) => item.id === this.selectedCurrencyId());
    return currency?.currency || '$TWD';
  });
  selectCurrency(id: number) {
    this.selectedCurrencyId.set(id);
    this.isCurrencyOpen.set(false);
  }

  currencyItem: CurrencyList[] = [
    { id: 1, currency: '$ HKD' },
    { id: 2, currency: 'P MOP' },
    { id: 3, currency: '¥ CNY' },
    { id: 4, currency: '$ TWD' },
    { id: 5, currency: '$ USD' },
    { id: 6, currency: '$ SGD' },
    { id: 7, currency: '€ EUR' },
    { id: 8, currency: '$ AUD' },
    { id: 9, currency: '£ GBP' },
    { id: 10, currency: '₱ PHP' },
    { id: 11, currency: 'RM MYR' },
    { id: 12, currency: '฿ THB' },
    { id: 13, currency: 'د.إ AED' },
    { id: 14, currency: '¥ JPY' },
    { id: 15, currency: '$ BND' },
    { id: 16, currency: '₩ KRW' },
    { id: 17, currency: 'Rp IDR' },
    { id: 18, currency: '₫ VND' },
    { id: 19, currency: '$ CAD' },
  ];
}
