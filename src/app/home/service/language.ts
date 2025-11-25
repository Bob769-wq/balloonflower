import { computed, Injectable, signal } from '@angular/core';

interface LanguageList {
  id: number;
  language: string;
}
@Injectable({
  providedIn: 'root',
})
export class Language {
  isLanguageOpen = signal(false);
  toggleLanguage() {
    this.isLanguageOpen.update((value) => !value);
  }
  selectedLanguageId = signal(1);
  selectedLanguage = computed(() => {
    const language = this.languageItem.find((item) => item.id === this.selectedLanguageId());
    return language?.language || '$TWD';
  });
  selectLanguage(id: number) {
    this.selectedLanguageId.set(id);
    this.isLanguageOpen.set(false);
  }

  languageItem: LanguageList[] = [
    { id: 1, language: 'English' },
    { id: 2, language: '繁體中文' },
  ];
}
