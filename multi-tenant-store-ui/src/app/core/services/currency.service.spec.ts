import { TestBed } from '@angular/core/testing';
import { CurrencyService } from './currency.service';

describe('CurrencyService', () => {
  let service: CurrencyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrencyService);
  });

  it('defaults the selected currency to the first supported currency (USD)', () => {
    expect(service.selectedCurrency().code).toBe('USD');
  });

  it('returns the amount unchanged when converting to the same currency', () => {
    expect(service.convert(45, 'USD')).toBe(45);
  });

  it('converts an amount from the base currency into the selected display currency', () => {
    service.setCurrency('INR');
    // 45 USD * (83 INR per USD / 1 USD per USD) = 3735
    expect(service.convert(45, 'USD')).toBeCloseTo(3735, 5);
  });

  it('converts between two non-USD currencies via their perUsd rates', () => {
    service.setCurrency('GBP');
    // 100 EUR -> USD -> GBP: (100 / 0.92) * 0.79
    expect(service.convert(100, 'EUR')).toBeCloseTo((100 / 0.92) * 0.79, 5);
  });

  it('falls back to the first supported currency for an unknown code', () => {
    service.setCurrency('does-not-exist');
    expect(service.selectedCurrency().code).toBe('USD');
  });

  it('setDefaultForTenant resets the selected currency to the tenant currency', () => {
    service.setCurrency('INR');
    service.setDefaultForTenant({ currency: { code: 'GBP', locale: 'en-GB', digitsInfo: '1.2-2' } } as never);
    expect(service.selectedCurrency().code).toBe('GBP');
  });
});
