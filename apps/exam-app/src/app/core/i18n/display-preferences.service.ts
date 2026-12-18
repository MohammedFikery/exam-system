import { Directionality } from '@angular/cdk/bidi';
import { DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { AR } from './ar';
import { EN } from './en';

@Injectable({ providedIn: 'root' })
export class DisplayPreferencesService {
  private readonly document = inject(DOCUMENT);
  private readonly direction = inject(Directionality);
  private readonly translate = inject(TranslateService);
  private readonly dark = signal(false);
  readonly isDark = this.dark.asReadonly();
  readonly language = this.translate.currentLang;

  constructor() {
    this.translate.setTranslation('en', EN);
    this.translate.setTranslation('ar', AR);
    this.translate.setFallbackLang('en');
    let language = 'en';
    let theme = 'light';
    try {
      language = localStorage.getItem('exam.language') ?? language;
      theme = localStorage.getItem('exam.theme') ?? theme;
    } catch {
      // Browser privacy settings can disable storage.
      this.applyLanguage('en');
      this.applyTheme(false);
      return;
    }
    this.applyLanguage(language === 'ar' ? 'ar' : 'en');
    this.applyTheme(theme === 'dark');
  }

  selectLanguage(language: 'ar' | 'en'): void {
    this.applyLanguage(language);
    this.save('exam.language', language);
  }

  toggleTheme(): void {
    this.applyTheme(!this.dark());
    this.save('exam.theme', this.dark() ? 'dark' : 'light');
  }

  private applyLanguage(language: 'ar' | 'en'): void {
    const dir = language === 'ar' ? 'rtl' : 'ltr';
    this.document.documentElement.lang = language;
    this.document.documentElement.dir = dir;
    if (this.direction.value !== dir) {
      this.direction.valueSignal.set(dir);
      this.direction.change.emit(dir);
    }
    this.translate.use(language);
    this.document.title = this.translate.instant('brand');
  }

  private applyTheme(dark: boolean): void {
    this.dark.set(dark);
    this.document.documentElement.classList.toggle('dark', dark);
  }

  private save(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
      console.warn('Display preferences are only available for this session.');
    }
  }
}
