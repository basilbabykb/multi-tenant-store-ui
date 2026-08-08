import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { Tenant } from '../../core/models/tenant.model';
import { CartItem } from '../../core/models/cart-item.model';

const TEST_TENANT: Tenant = {
  id: 'tenant-1',
  slug: 'test-store',
  name: 'Test Store',
  tagline: 'Testing',
  logoInitials: 'TS',
  themeId: 'default',
  currency: { code: 'USD', locale: 'en-US', digitsInfo: '1.2-2' },
  address: '1 Test St',
  phone: '555-0100',
  email: 'store@test.com',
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
  let component: CheckoutComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    });

    TestBed.inject(TenantService).setCurrentTenant(TEST_TENANT);
    cartService = TestBed.inject(CartService);
  });

  it('charges the flat delivery fee when the subtotal is below the free-delivery threshold', () => {
    cartService.add(cartItem(20));
    component = TestBed.createComponent(CheckoutComponent).componentInstance;

    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(5);
  });

  it('waives the delivery fee once the subtotal reaches the free-delivery threshold', () => {
    cartService.add(cartItem(50));
    component = TestBed.createComponent(CheckoutComponent).componentInstance;

    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(0);
  });

  it('never charges a delivery fee for collection orders, regardless of subtotal', () => {
    cartService.add(cartItem(20));
    component = TestBed.createComponent(CheckoutComponent).componentInstance;

    component.fulfillmentMethod.set('collection');

    expect(component.deliveryFee()).toBe(0);
  });
});
