import { TestBed } from '@angular/core/testing';
import { OrderService, CreateOrderRequest } from './order.service';
import { CartItem } from '../models/cart-item.model';

describe('OrderService', () => {
  const tenantSlug = 'acme-store';
  const storageKey = `orders::${tenantSlug}`;

  const items: CartItem[] = [
    { productId: 'p1', variantId: 'v1', productTitle: 'Widget', productImageUrl: '', variantLabel: 'S', unitPrice: 10, quantity: 2 },
    { productId: 'p2', variantId: 'v2', productTitle: 'Gadget', productImageUrl: '', variantLabel: 'M', unitPrice: 5, quantity: 3 }
  ];

  const baseRequest: CreateOrderRequest = {
    tenantId: 't1',
    tenantSlug,
    items,
    customerName: 'Jane',
    customerEmail: 'jane@example.com',
    customerPhone: '555',
    customerAddress: '1 Road',
    fulfillmentMethod: 'delivery',
    deliveryFee: 4
  };

  let service: OrderService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrderService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('computes subtotal from line items and adds the delivery fee to the total', () => {
    const order = service.createOrder(baseRequest);
    expect(order.subtotal).toBe(35); // 10*2 + 5*3
    expect(order.total).toBe(39); // 35 + 4 delivery fee
  });

  it('does not throw and starts a fresh sequence when stored orders JSON is corrupt', () => {
    localStorage.setItem(storageKey, 'not-json');
    let order!: ReturnType<OrderService['createOrder']>;
    expect(() => (order = service.createOrder(baseRequest))).not.toThrow();
    expect(order.orderNumber).toBe('ORD-ACME-0001');
  });

  it('increments the order sequence per tenant', () => {
    const first = service.createOrder(baseRequest);
    const second = service.createOrder(baseRequest);
    expect(first.orderNumber).toBe('ORD-ACME-0001');
    expect(second.orderNumber).toBe('ORD-ACME-0002');
  });
});
