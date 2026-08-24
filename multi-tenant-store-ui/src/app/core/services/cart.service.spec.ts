import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { CartItem } from '../models/cart-item.model';

describe('CartService', () => {
  const tenantSlug = 'acme-store';
  const storageKey = `cart::${tenantSlug}`;

  const sampleItem: CartItem = {
    productId: 'p1',
    variantId: 'v1',
    productTitle: 'Widget',
    productImageUrl: '',
    variantLabel: 'Small',
    unitPrice: 10,
    quantity: 2
  };

  let service: CartService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('loads persisted cart items for a tenant', () => {
    localStorage.setItem(storageKey, JSON.stringify([sampleItem]));
    service.loadForTenant(tenantSlug);
    expect(service.cartItems()).toEqual([sampleItem]);
  });

  it('does not throw and starts empty when stored cart JSON is corrupt', () => {
    localStorage.setItem(storageKey, '￿ not json');
    expect(() => service.loadForTenant(tenantSlug)).not.toThrow();
    expect(service.cartItems()).toEqual([]);
  });

  it('clears the corrupt value so it self-heals on the next read', () => {
    localStorage.setItem(storageKey, 'corrupt');
    service.loadForTenant(tenantSlug);
    expect(localStorage.getItem(storageKey)).toBeNull();
  });
});
