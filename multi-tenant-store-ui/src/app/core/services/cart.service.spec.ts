import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';

describe('CartService', () => {
  const slug = 'acme-store';
  const storageKey = `cart::${slug}`;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('loads persisted cart items for the tenant', () => {
    const items = [{ variantId: 'v1', unitPrice: 10, quantity: 2 }];
    localStorage.setItem(storageKey, JSON.stringify(items));

    const service = TestBed.inject(CartService);
    service.loadForTenant(slug);

    expect(service.itemCount()).toBe(2);
    expect(service.subtotal()).toBe(20);
  });

  it('falls back to an empty cart and removes the key when the stored value is unparseable', () => {
    localStorage.setItem(storageKey, '{ not valid json');

    const service = TestBed.inject(CartService);
    expect(() => service.loadForTenant(slug)).not.toThrow();

    expect(service.itemCount()).toBe(0);
    expect(localStorage.getItem(storageKey)).toBeNull();
  });

  it('falls back to an empty cart and removes the key when the parsed value is not an array', () => {
    localStorage.setItem(storageKey, JSON.stringify({ variantId: 'v1' }));

    const service = TestBed.inject(CartService);
    service.loadForTenant(slug);

    expect(service.itemCount()).toBe(0);
    expect(localStorage.getItem(storageKey)).toBeNull();
  });
});
