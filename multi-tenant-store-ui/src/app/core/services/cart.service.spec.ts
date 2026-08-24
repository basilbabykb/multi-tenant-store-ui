import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { CartItem } from '../models/cart-item.model';

describe('CartService', () => {
  let service: CartService;

  const item = (overrides: Partial<CartItem> = {}): CartItem => ({
    productId: 'prod-1',
    variantId: 'variant-1',
    productTitle: 'Widget',
    productImageUrl: 'widget.png',
    variantLabel: 'Small',
    unitPrice: 10,
    quantity: 1,
    ...overrides
  });

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
    service.loadForTenant('cart-service-spec-tenant');
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('starts with a zero subtotal', () => {
    expect(service.subtotal()).toBe(0);
  });

  it('sums unitPrice * quantity across all items', () => {
    service.add(item({ variantId: 'variant-1', unitPrice: 10, quantity: 2 }));
    service.add(item({ variantId: 'variant-2', unitPrice: 5, quantity: 3 }));

    expect(service.subtotal()).toBe(10 * 2 + 5 * 3);
  });

  it('recomputes the subtotal when a quantity changes', () => {
    service.add(item({ variantId: 'variant-1', unitPrice: 10, quantity: 1 }));
    service.updateQuantity('variant-1', 4);

    expect(service.subtotal()).toBe(40);
  });

  it('recomputes the subtotal when an item is removed', () => {
    service.add(item({ variantId: 'variant-1', unitPrice: 10, quantity: 1 }));
    service.add(item({ variantId: 'variant-2', unitPrice: 20, quantity: 1 }));
    service.remove('variant-1');

    expect(service.subtotal()).toBe(20);
  });

  it('resets the subtotal to zero on clear', () => {
    service.add(item());
    service.clear();

    expect(service.subtotal()).toBe(0);
  });
});
