import { Currency } from '../models/currency.model';

/** perUsd rates are illustrative fixed rates for mock display conversion, not live rates. */
export const SUPPORTED_CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar', locale: 'en-US', digitsInfo: '1.2-2', perUsd: 1 },
  { code: 'INR', name: 'Indian Rupee', locale: 'en-IN', digitsInfo: '1.0-2', perUsd: 83 },
  { code: 'EUR', name: 'Euro', locale: 'en-US', digitsInfo: '1.2-2', perUsd: 0.92 },
  { code: 'GBP', name: 'British Pound', locale: 'en-US', digitsInfo: '1.2-2', perUsd: 0.79 }
];
