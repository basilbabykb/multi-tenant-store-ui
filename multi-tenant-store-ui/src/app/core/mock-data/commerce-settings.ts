/** Mock commerce thresholds, kept in each currency's own scale rather than converting a single USD figure. */
export const FREE_DELIVERY_THRESHOLD_BY_CURRENCY: Record<string, number> = {
  USD: 50,
  INR: 1500,
  GBP: 1
};

export const FLAT_DELIVERY_FEE_BY_CURRENCY: Record<string, number> = {
  USD: 5,
  INR: 150,
  GBP: 3.99
};

export function qualifiesForFreeDelivery(currencyCode: string, subtotal: number): boolean {
  const threshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY[currencyCode] ?? 50;
  return subtotal >= threshold;
}

/** Single source of truth for the delivery fee: free once the tenant's currency-specific threshold is met. */
export function getDeliveryFee(currencyCode: string, subtotal: number): number {
  if (qualifiesForFreeDelivery(currencyCode, subtotal)) {
    return 0;
  }
  return FLAT_DELIVERY_FEE_BY_CURRENCY[currencyCode] ?? 5;
}
