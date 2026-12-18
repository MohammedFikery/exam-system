// @vitest-environment jsdom
import '@angular/compiler';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { provideTranslateService, TranslateService } from '@ngx-translate/core';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { DisplayPreferencesService } from './display-preferences.service';
import { AR } from './ar';
import { EN } from './en';

describe('Display preferences', () => {
  beforeAll(() => TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting()));
  beforeEach(() => {
    const values = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
    });
    TestBed.configureTestingModule({ providers: [provideTranslateService(), DisplayPreferencesService] });
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    TestBed.resetTestingModule();
  });

  it('switches translations, direction and theme independently', () => {
    const preferences = TestBed.inject(DisplayPreferencesService);
    const translate = TestBed.inject(TranslateService);
    expect(translate.instant('login')).toBe('Login');
    preferences.toggleTheme();
    preferences.selectLanguage('ar');
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.documentElement.lang).toBe('ar');
    expect(translate.instant('question', { current: 2, total: 5 })).toBe('السؤال 2 من 5');
    expect(localStorage.getItem('exam.language')).toBe('ar');
    expect(localStorage.getItem('exam.theme')).toBe('dark');
    preferences.selectLanguage('en');
    expect(document.documentElement.dir).toBe('ltr');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    preferences.toggleTheme();
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('restores saved preferences at startup', () => {
    localStorage.setItem('exam.theme', 'dark');
    localStorage.setItem('exam.language', 'ar');
    const preferences = TestBed.inject(DisplayPreferencesService);
    expect(preferences.isDark()).toBe(true);
    expect(document.title).toBe(AR.brand);
  });

  it('keeps the controls usable when storage is blocked', () => {
    vi.spyOn(localStorage, 'getItem').mockImplementation(() => {
      throw new DOMException();
    });
    vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
      throw new DOMException();
    });
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const preferences = TestBed.inject(DisplayPreferencesService);
    preferences.selectLanguage('ar');
    preferences.toggleTheme();
    expect(preferences.isDark()).toBe(true);
    expect(document.documentElement.dir).toBe('rtl');
  });

  it('keeps the same interpolation parameters in both languages', () => {
    const parameters = (text: string) => text.match(/{{\w+}}/g)?.sort() ?? [];
    for (const key of Object.keys(EN) as (keyof typeof EN)[]) {
      expect(parameters(AR[key])).toEqual(parameters(EN[key]));
    }
  });
});
