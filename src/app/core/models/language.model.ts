export type LanguageCode = 'ar' | 'fr' | 'en';

export interface LanguageOption {
  readonly code: LanguageCode;
  readonly label: string;
  readonly direction: 'rtl' | 'ltr';
}

export type TranslationDictionary = Record<string, unknown>;
