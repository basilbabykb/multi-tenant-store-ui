import { CurrencyPipe } from '@angular/common';
import { Pipe, PipeTransform, inject } from '@angular/core';
import { CurrencyService } from '../../core/services/currency.service';
import { TenantService } from '../../core/services/tenant.service';

/**
 * Formats an amount (given in the current tenant's base currency) in whichever currency
 * the shopper has picked from the header switcher — impure so it re-renders on switch,
 * since the selected currency isn't part of the pipe's input.
 */
@Pipe({ name: 'storeCurrency', standalone: true, pure: false })
export class StoreCurrencyPipe implements PipeTransform {
  private readonly tenantService = inject(TenantService);
  private readonly currencyService = inject(CurrencyService);

  transform(amount: number | null | undefined): string | null {
    if (amount == null) {
      return null;
    }
    const tenant = this.tenantService.currentTenant();
    if (!tenant) {
      return null;
    }
    const display = this.currencyService.selectedCurrency();
    const converted = this.currencyService.convert(amount, tenant.currency.code);
    // CurrencyPipe isn't DI-provided by Angular (only usable as a template pipe), so it's instantiated directly here.
    return new CurrencyPipe(display.locale).transform(converted, display.code, 'symbol', display.digitsInfo);
  }
}
