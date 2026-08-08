import { TestBed } from '@angular/core/testing';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart-item.model';
import { Tenant } from '../../core/models/tenant.model';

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

function makeCartItem(unitPrice: number): CartItem {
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

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutComponent]
    }).compileComponents();

    tenantService = TestBed.inject(TenantService);
    cartService = TestBed.inject(CartService);
    tenantService.setCurrentTenant(USD_TENANT);
  });

  it('charges the flat delivery fee when the subtotal is below the free-delivery threshold', () => {
    cartService.add(makeCartItem(49));
    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;

    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(component.flatDeliveryFee);
  });

  it('waives the delivery fee once the subtotal meets the free-delivery threshold', () => {
    cartService.add(makeCartItem(50));
    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;

    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(0);
  });

  it('waives the delivery fee above the free-delivery threshold', () => {
    cartService.add(makeCartItem(75));
    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;

    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(0);
  });
});
