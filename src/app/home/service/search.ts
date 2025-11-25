import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Search {
  isSearchOpen = signal(false);
  toggleSearch() {
    this.isSearchOpen.update((value) => !value);
  }
}
