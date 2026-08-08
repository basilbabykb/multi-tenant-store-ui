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
  deliveryFee: number;
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  createOrder(request: CreateOrderRequest): Order {
    const orders = this.readOrders(request.tenantSlug);
    const subtotal = request.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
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
      deliveryFee: request.deliveryFee,
      subtotal,
      total: subtotal + request.deliveryFee,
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
    const key = this.storageKey(tenantSlug);
    const raw = localStorage.getItem(key);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        localStorage.removeItem(key);
        return [];
      }
      return parsed as Order[];
    } catch {
      localStorage.removeItem(key);
      return [];
    }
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
