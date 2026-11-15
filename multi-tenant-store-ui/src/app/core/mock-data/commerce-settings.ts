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

/** Shared by the cart and checkout pages so the promised free-delivery threshold is always honored. */
export function resolveDeliveryFee(currencyCode: string, subtotal: number): number {
  const threshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY[currencyCode] ?? 50;
  const flatFee = FLAT_DELIVERY_FEE_BY_CURRENCY[currencyCode] ?? 5;
  return subtotal >= threshold ? 0 : flatFee;
}
