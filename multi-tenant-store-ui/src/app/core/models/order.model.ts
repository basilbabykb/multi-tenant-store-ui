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
  deliveryFee: number;
  subtotal: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}
