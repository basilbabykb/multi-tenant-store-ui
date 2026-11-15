import { CurrencyPipe } from '@angular/common';
import { Pipe, PipeTransform, inject } from '@angular/core';
import { TenantService } from '../../core/services/tenant.service';

/**
 * Formats an amount in the tenant's own base currency — the currency the store actually
 * transacts in and that Stripe is configured to charge. Unlike {@link StoreCurrencyPipe},
 * it deliberately ignores the header display-currency switcher, so checkout totals always
 * match the amount/currency the payment element will really charge. Pure: a tenant's base
 * currency never changes mid-session, so it doesn't need to re-run on switcher changes.
 */
@Pipe({ name: 'baseCurrency', standalone: true })
export class BaseCurrencyPipe implements PipeTransform {
  private readonly tenantService = inject(TenantService);

  transform(amount: number | null | undefined): string | null {
    if (amount == null) {
      return null;
    }
    const tenant = this.tenantService.currentTenant();
    if (!tenant) {
      return null;
    }
    const { code, locale, digitsInfo } = tenant.currency;
    // CurrencyPipe isn't DI-provided by Angular (only usable as a template pipe), so it's instantiated directly here.
    return new CurrencyPipe(locale).transform(amount, code, 'symbol', digitsInfo);
  }
}
