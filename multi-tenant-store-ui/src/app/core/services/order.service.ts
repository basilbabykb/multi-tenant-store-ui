import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { FulfillmentMethod, Order } from '../models/order.model';

export interface CreateOrderRequest {
  tenantId: string;
  tenantSlug: string;
  items: CartItem[];
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  fulfillmentMethod: FulfillmentMethod;
  /** ISO code of the currency the customer was shown and charged in. */
  currency: string;
  /** Subtotal and delivery fee already expressed in `currency` (not the tenant base currency). */
  subtotal: number;
  deliveryFee: number;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  createOrder(request: CreateOrderRequest): Order {
    const orders = this.readOrders(request.tenantSlug);
    const sequence = orders.length + 1;
    const tenantPrefix = request.tenantSlug.split('-')[0].toUpperCase();

    const order: Order = {
      id: this.generateId(),
      orderNumber: `ORD-${tenantPrefix}-${sequence.toString().padStart(4, '0')}`,
      tenantId: request.tenantId,
      items: request.items,
      customerName: request.customerName,
      customerEmail: request.customerEmail,
      customerPhone: request.customerPhone,
      customerAddress: request.customerAddress,
      fulfillmentMethod: request.fulfillmentMethod,
      currency: request.currency,
      deliveryFee: request.deliveryFee,
      subtotal: request.subtotal,
      total: request.subtotal + request.deliveryFee,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    this.writeOrders(request.tenantSlug, [...orders, order]);
    return order;
  }

  getOrder(tenantSlug: string, orderId: string): Order | undefined {
    return this.readOrders(tenantSlug).find((order) => order.id === orderId);
  }

  private readOrders(tenantSlug: string): Order[] {
    const raw = localStorage.getItem(this.storageKey(tenantSlug));
    return raw ? (JSON.parse(raw) as Order[]) : [];
  }

  private writeOrders(tenantSlug: string, orders: Order[]): void {
    localStorage.setItem(this.storageKey(tenantSlug), JSON.stringify(orders));
  }

  private storageKey(tenantSlug: string): string {
    return `orders::${tenantSlug}`;
  }

  private generateId(): string {
    return typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `order-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}
