import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { firstValueFrom, forkJoin } from 'rxjs';
import { LanguageCode, LanguageOption, TranslationDictionary } from '../models/language.model';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly storageKey = 'till9-language-v3';
  private readonly translations = signal<TranslationDictionary>({});

  readonly languages: readonly LanguageOption[] = [
    { code: 'fr', label: 'Français', direction: 'ltr' },
    { code: 'en', label: 'English', direction: 'ltr' },
    { code: 'ar', label: 'العربية', direction: 'rtl' }
  ];
  readonly currentLanguage = signal<LanguageCode>(this.readStoredLanguage());
  readonly loading = signal(false);

  constructor() {
    void this.setLanguage(this.currentLanguage());
  }

  async setLanguage(language: LanguageCode): Promise<void> {
    if (!this.isSupported(language)) return;

    this.loading.set(true);
    try {
      const [dictionary, errors] = await firstValueFrom(forkJoin([
        this.http.get<TranslationDictionary>(`/i18n/${language}.json`),
        this.http.get<Record<LanguageCode, TranslationDictionary>>('/i18n/error.json')
      ]));
      this.translations.set({ ...dictionary, errors: errors[language] ?? {} });
      this.currentLanguage.set(language);
      localStorage.setItem(this.storageKey, language);
      this.applyDocumentLanguage(language);
      this.applyDocumentMetadata();
    } catch {
      console.error('Unable to load translation resources.');
    } finally {
      this.loading.set(false);
    }
  }

  translate(key: string, params: Record<string, string | number> = {}): string {
    const value = this.findValue(this.translations(), key);
    if (typeof value !== 'string') return key;

    return value.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, name: string) => String(params[name] ?? `{{${name}}}`));
  }

  translateError(key: string): string {
    return this.translate(`errors.${key}`);
  }

  private findValue(dictionary: TranslationDictionary, key: string): unknown {
    return key.split('.').reduce<unknown>((value, segment) => {
      if (typeof value !== 'object' || value === null) return undefined;
      return (value as TranslationDictionary)[segment];
    }, dictionary);
  }

  private applyDocumentLanguage(language: LanguageCode): void {
    const option = this.languages.find(item => item.code === language);
    this.document.documentElement.lang = language;
    this.document.documentElement.dir = option?.direction ?? 'ltr';
  }

  private applyDocumentMetadata(): void {
    this.title.setTitle(this.translate('meta.title'));
    this.meta.updateTag({ name: 'description', content: this.translate('meta.description') });
  }

  private readStoredLanguage(): LanguageCode {
    const stored = localStorage.getItem(this.storageKey);
    return this.isSupported(stored) ? stored : 'fr';
  }

  private isSupported(language: string | null): language is LanguageCode {
    return language === 'ar' || language === 'fr' || language === 'en';
  }
}
