import { FLAT_DELIVERY_FEE_BY_CURRENCY, FREE_DELIVERY_THRESHOLD_BY_CURRENCY, resolveDeliveryFee } from './commerce-settings';

describe('resolveDeliveryFee', () => {
  it('charges the flat fee when the subtotal is below the threshold', () => {
    const belowThreshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY['USD'] - 0.01;
    expect(resolveDeliveryFee('USD', belowThreshold)).toBe(FLAT_DELIVERY_FEE_BY_CURRENCY['USD']);
  });

  it('waives the fee once the subtotal meets the threshold', () => {
    expect(resolveDeliveryFee('USD', FREE_DELIVERY_THRESHOLD_BY_CURRENCY['USD'])).toBe(0);
  });

  it('waives the fee when the subtotal exceeds the threshold', () => {
    const aboveThreshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY['USD'] + 10;
    expect(resolveDeliveryFee('USD', aboveThreshold)).toBe(0);
  });

  it('falls back to default threshold and fee for an unknown currency', () => {
    expect(resolveDeliveryFee('XYZ', 49)).toBe(5);
    expect(resolveDeliveryFee('XYZ', 50)).toBe(0);
  });
});
