import { CartItem } from './cart-item.model';

export type FulfillmentMethod = 'delivery' | 'collection';
export type OrderStatus = 'Pending' | 'Completed';

export interface Order {
  id: string;
  orderNumber: string;
  tenantId: string;
  items: CartItem[];
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  fulfillmentMethod: FulfillmentMethod;
  /** ISO code of the currency the customer was shown, charged, and recorded in. */
  currency: string;
  deliveryFee: number;
  subtotal: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}
