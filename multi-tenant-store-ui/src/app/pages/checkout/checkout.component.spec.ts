import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { Tenant } from '../../core/models/tenant.model';
import { CartItem } from '../../core/models/cart-item.model';
import { FLAT_DELIVERY_FEE_BY_CURRENCY, FREE_DELIVERY_THRESHOLD_BY_CURRENCY } from '../../core/mock-data/commerce-settings';

const USD_TENANT: Tenant = {
  id: 'tenant-aurora',
  slug: 'aurora-electronics',
  name: 'Aurora Electronics',
  tagline: 'Laptops & phones, sensibly priced.',
  logoInitials: 'AE',
  themeId: 'electric-blue',
  currency: { code: 'USD', locale: 'en-US', digitsInfo: '1.2-2' },
  address: '12 Circuit Lane, Springfield, ST 10001',
  phone: '(555) 010-2201',
  email: 'hello@aurora-electronics.example',
  isActive: true
};

function cartItem(unitPrice: number): CartItem {
  return {
    productId: 'product-1',
    variantId: 'variant-1',
    productTitle: 'Test Product',
    productImageUrl: '',
    variantLabel: 'Default',
    unitPrice,
    quantity: 1
  };
}

describe('CheckoutComponent', () => {
  let tenantService: TenantService;
  let cartService: CartService;
  const threshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY[USD_TENANT.currency.code];
  const flatFee = FLAT_DELIVERY_FEE_BY_CURRENCY[USD_TENANT.currency.code];

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    });

    tenantService = TestBed.inject(TenantService);
    tenantService.setCurrentTenant(USD_TENANT);
    cartService = TestBed.inject(CartService);
    cartService.loadForTenant(USD_TENANT.slug);
  });

  it('charges the flat delivery fee when the subtotal is below the free-delivery threshold', () => {
    cartService.add(cartItem(threshold - 1));
    const component = TestBed.createComponent(CheckoutComponent).componentInstance;
    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(flatFee);
    expect(component.total()).toBe(cartService.subtotal() + flatFee);
  });

  it('waives the delivery fee once the subtotal meets the free-delivery threshold', () => {
    cartService.add(cartItem(threshold));
    const component = TestBed.createComponent(CheckoutComponent).componentInstance;
    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(0);
    expect(component.total()).toBe(cartService.subtotal());
  });

  it('never charges a delivery fee for collection orders, regardless of subtotal', () => {
    cartService.add(cartItem(threshold - 1));
    const component = TestBed.createComponent(CheckoutComponent).componentInstance;
    component.fulfillmentMethod.set('collection');

    expect(component.deliveryFee()).toBe(0);
  });
});
