export interface Currency {
  code: string;
  name: string;
  locale: string;
  digitsInfo: string;
  /** Units of this currency per 1 USD, used only for mock display conversion. */
  perUsd: number;
}
