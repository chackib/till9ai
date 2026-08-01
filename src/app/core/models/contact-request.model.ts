export interface ContactRequest {
  readonly name?: string;
  readonly message: string;
  readonly source: 'website';
  readonly createdAt: Date;
}
