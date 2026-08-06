export interface Service {
  readonly id: string;
  readonly number: string;
  readonly icon: string;
  readonly titleKey: string;
  readonly descriptionKey: string;
  readonly bulletKeys: readonly string[];
  readonly featured?: boolean;
}
