import { CurrencyPipe } from '@angular/common';
import { Pipe, PipeTransform, inject } from '@angular/core';
import { CurrencyService } from '../../core/services/currency.service';

/**
 * Formats an amount that is ALREADY expressed in the given currency `code` — no conversion.
 * Used to render an order in the exact currency the customer was charged and recorded in,
 * independent of whatever the header currency switcher is currently set to.
 */
@Pipe({ name: 'currencyByCode', standalone: true, pure: true })
export class CurrencyByCodePipe implements PipeTransform {
  private readonly currencyService = inject(CurrencyService);

  transform(amount: number | null | undefined, code: string): string | null {
    if (amount == null) {
      return null;
    }
    const currency = this.currencyService.currencyByCode(code);
    // CurrencyPipe isn't DI-provided by Angular (only usable as a template pipe), so it's instantiated directly here.
    return new CurrencyPipe(currency.locale).transform(amount, currency.code, 'symbol', currency.digitsInfo);
  }
}
