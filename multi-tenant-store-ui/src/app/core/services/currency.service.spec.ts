import { TestBed } from '@angular/core/testing';
import { CurrencyService } from './currency.service';

describe('CurrencyService', () => {
  let service: CurrencyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrencyService);
  });

  it('defaults to the first supported currency', () => {
    expect(service.selectedCurrency().code).toBe('USD');
  });

  it('returns the amount unchanged when the selected currency matches the source currency', () => {
    expect(service.convert(100, 'USD')).toBe(100);
  });

  it('converts an amount from the source currency into the selected display currency', () => {
    service.setCurrency('INR');
    // USD -> INR at perUsd 83: 100 USD becomes 8300 INR.
    expect(service.convert(100, 'USD')).toBe(8300);
  });

  it('converts between two non-USD currencies via their perUsd rates', () => {
    service.setCurrency('EUR');
    // 8300 INR -> USD (/83) -> EUR (*0.92)
    expect(service.convert(8300, 'INR')).toBeCloseTo(92, 5);
  });

  it('falls back to the first supported currency for an unknown code', () => {
    service.setCurrency('does-not-exist');
    expect(service.selectedCurrency().code).toBe('USD');
  });

  it('setDefaultForTenant sets the selected currency to the tenant currency', () => {
    service.setCurrency('INR');
    service.setDefaultForTenant({ currency: { code: 'GBP', locale: 'en-GB', digitsInfo: '1.2-2' } } as any);
    expect(service.selectedCurrency().code).toBe('GBP');
  });
});
