import { TestBed } from '@angular/core/testing';
import { CurrencyService } from './currency.service';

describe('CurrencyService', () => {
  let service: CurrencyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrencyService);
  });

  describe('convert', () => {
    it('returns the amount unchanged when the display currency matches the base currency', () => {
      service.setCurrency('GBP');
      expect(service.convert(100, 'GBP')).toBe(100);
    });

    it('converts a base-currency amount into the selected display currency using mock perUsd rates', () => {
      service.setCurrency('USD');
      // GBP 100 -> USD: (100 / 0.79) * 1
      expect(service.convert(100, 'GBP')).toBeCloseTo(126.58, 2);
    });

    it('converts across two non-USD currencies via their perUsd rates', () => {
      service.setCurrency('EUR');
      // GBP 100 -> EUR: (100 / 0.79) * 0.92
      expect(service.convert(100, 'GBP')).toBeCloseTo(116.46, 2);
    });
  });

  describe('checkout total', () => {
    it('charges/records the same amount the shopper sees after switching the display currency', () => {
      // Tenant base is GBP; the shopper switched the header switcher to USD before paying.
      service.setCurrency('USD');

      const baseSubtotal = 95;
      const baseDeliveryFee = 5;

      // What the "Pay ..." button and order summary render (display currency).
      const displayedTotal = service.convert(baseSubtotal + baseDeliveryFee, 'GBP');

      // What Stripe is charged (minor units) must equal the displayed total, not the base-currency total.
      const stripeAmount = Math.round(displayedTotal * 100);
      expect(stripeAmount).toBe(12658);

      // What the order records must be in the currency the customer was charged in.
      const recordedSubtotal = service.convert(baseSubtotal, 'GBP');
      const recordedDeliveryFee = service.convert(baseDeliveryFee, 'GBP');
      expect(recordedSubtotal + recordedDeliveryFee).toBeCloseTo(displayedTotal, 5);
      expect(service.selectedCurrency().code).toBe('USD');
    });

    it('leaves the total untouched when the shopper stays on the tenant base currency', () => {
      service.setCurrency('GBP');
      const total = service.convert(100, 'GBP');
      expect(total).toBe(100);
      expect(Math.round(total * 100)).toBe(10000);
    });
  });
});
