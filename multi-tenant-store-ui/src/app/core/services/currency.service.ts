import { Injectable, signal } from '@angular/core';
import { Currency } from '../models/currency.model';
import { Tenant } from '../models/tenant.model';
import { SUPPORTED_CURRENCIES } from '../mock-data/currencies.mock';

@Injectable({ providedIn: 'root' })
export class CurrencyService {
  readonly supportedCurrencies = SUPPORTED_CURRENCIES;
  readonly selectedCurrency = signal<Currency>(SUPPORTED_CURRENCIES[0]);

  /** Resets the display currency to the tenant's own currency whenever a store is (re)entered. */
  setDefaultForTenant(tenant: Tenant): void {
    this.selectedCurrency.set(this.getByCode(tenant.currency.code));
  }

  setCurrency(code: string): void {
    this.selectedCurrency.set(this.getByCode(code));
  }

  /** Converts an amount from the tenant's base currency into the currently selected display currency. */
  convert(amount: number, fromCode: string): number {
    const from = this.getByCode(fromCode);
    const to = this.selectedCurrency();
    if (from.code === to.code) {
      return amount;
    }
    return (amount / from.perUsd) * to.perUsd;
  }

  /** Currency metadata for a code (falls back to the first supported currency). */
  currencyByCode(code: string): Currency {
    return this.getByCode(code);
  }

  private getByCode(code: string): Currency {
    return this.supportedCurrencies.find((currency) => currency.code === code) ?? this.supportedCurrencies[0];
  }
}
