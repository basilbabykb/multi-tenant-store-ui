import { TestBed } from '@angular/core/testing';
import { CurrencyService } from './currency.service';

describe('CurrencyService', () => {
  let service: CurrencyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrencyService);
  });

  it('returns the amount unchanged when converting within the same currency', () => {
    service.setCurrency('USD');
    expect(service.convert(100, 'USD')).toBe(100);
  });

  it('converts from the base currency into the selected display currency', () => {
    service.setCurrency('INR'); // perUsd 83
    // 10 USD (perUsd 1) -> INR: (10 / 1) * 83
    expect(service.convert(10, 'USD')).toBeCloseTo(830);
  });

  it('converts between two non-USD currencies via their perUsd rates', () => {
    service.setCurrency('GBP'); // perUsd 0.79
    // 92 EUR (perUsd 0.92) -> GBP: (92 / 0.92) * 0.79
    expect(service.convert(92, 'EUR')).toBeCloseTo(79);
  });
});
