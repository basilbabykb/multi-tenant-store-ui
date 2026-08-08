import { TestBed } from '@angular/core/testing';
import { OrderService, CreateOrderRequest } from './order.service';

describe('OrderService', () => {
  const slug = 'acme-store';
  const storageKey = `orders::${slug}`;

  const baseRequest: CreateOrderRequest = {
    tenantId: 't1',
    tenantSlug: slug,
    items: [
      {
        productId: 'p1',
        variantId: 'v1',
        productTitle: 'Widget',
        productImageUrl: '',
        variantLabel: 'Default',
        unitPrice: 10,
        quantity: 1
      }
    ],
    customerName: 'Jane',
    customerEmail: 'jane@example.com',
    customerPhone: '555-0100',
    customerAddress: '1 Main St',
    fulfillmentMethod: 'delivery',
    deliveryFee: 5
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('creates an order without throwing when stored orders are unparseable', () => {
    localStorage.setItem(storageKey, 'not json at all');

    const service = TestBed.inject(OrderService);
    let order: ReturnType<OrderService['createOrder']> | undefined;
    expect(() => (order = service.createOrder(baseRequest))).not.toThrow();

    // Sequence restarts from 1 because the corrupt value was discarded.
    expect(order!.orderNumber).toBe('ORD-ACME-0001');
    expect(service.getOrder(slug, order!.id)).toEqual(order!);
  });

  it('recovers gracefully when the stored value is not an array', () => {
    localStorage.setItem(storageKey, JSON.stringify({ id: 'legacy' }));

    const service = TestBed.inject(OrderService);
    expect(() => service.getOrder(slug, 'missing')).not.toThrow();
    expect(service.getOrder(slug, 'missing')).toBeUndefined();
    expect(localStorage.getItem(storageKey)).toBeNull();
  });
});
