import { FulfillmentMethod } from '../models/order.model';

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

/** Single source of truth for whether a subtotal has unlocked free delivery — shared by the cart banner and checkout. */
export function qualifiesForFreeDelivery(subtotal: number, currencyCode: string): boolean {
  const threshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY[currencyCode] ?? 50;
  return subtotal >= threshold;
}

/** Single source of truth for the delivery fee actually charged — shared by the cart display and checkout. */
export function getDeliveryFee(fulfillmentMethod: FulfillmentMethod, subtotal: number, currencyCode: string): number {
  if (fulfillmentMethod === 'collection' || qualifiesForFreeDelivery(subtotal, currencyCode)) {
    return 0;
  }
  return FLAT_DELIVERY_FEE_BY_CURRENCY[currencyCode] ?? 5;
}
