import { TestBed } from '@angular/core/testing';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart-item.model';
import { Tenant } from '../../core/models/tenant.model';
import { FREE_DELIVERY_THRESHOLD_BY_CURRENCY, FLAT_DELIVERY_FEE_BY_CURRENCY } from '../../core/mock-data/commerce-settings';

const TENANT: Tenant = {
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
  let cartService: CartService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutComponent]
    }).compileComponents();

    const tenantService = TestBed.inject(TenantService);
    tenantService.setCurrentTenant(TENANT);
    cartService = TestBed.inject(CartService);
  });

  it('charges the flat delivery fee when the subtotal is below the free-delivery threshold', () => {
    const threshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY[TENANT.currency.code];
    cartService.add(cartItem(threshold - 10));

    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;

    expect(component.deliveryFee()).toBe(FLAT_DELIVERY_FEE_BY_CURRENCY[TENANT.currency.code]);
  });

  it('waives the delivery fee once the subtotal reaches the free-delivery threshold', () => {
    const threshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY[TENANT.currency.code];
    cartService.add(cartItem(threshold));

    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;

    expect(component.deliveryFee()).toBe(0);
  });

  it('never charges delivery for collection orders, regardless of subtotal', () => {
    cartService.add(cartItem(1));

    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;
    component.fulfillmentMethod.set('collection');

    expect(component.deliveryFee()).toBe(0);
  });
});
