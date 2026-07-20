export interface TenantCurrency {
  /** ISO 4217 currency code, e.g. 'USD' or 'INR'. */
  code: string;
  /** BCP 47 locale used for grouping/decimal formatting, e.g. 'en-US' or 'en-IN'. */
  locale: string;
  /** Angular CurrencyPipe digitsInfo, e.g. '1.2-2' (always 2 decimals) or '1.0-2' (whole amounts by default). */
  digitsInfo: string;
}

export interface Tenant {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  logoInitials: string;
  themeId: string;
  currency: TenantCurrency;
  address: string;
  phone: string;
  email: string;
  isActive: boolean;
}
