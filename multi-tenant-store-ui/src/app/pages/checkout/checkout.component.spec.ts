import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';
import { CartItem } from '../../core/models/cart-item.model';

describe('CheckoutComponent', () => {
  let cartService: CartService;

  const cartItem = (unitPrice: number): CartItem => ({
    productId: 'prod-1',
    variantId: 'variant-1',
    productTitle: 'Test product',
    productImageUrl: '',
    variantLabel: 'Default',
    unitPrice,
    quantity: 1
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    const tenantService = TestBed.inject(TenantService);
    tenantService.setCurrentTenant(MOCK_TENANTS.find((tenant) => tenant.id === 'tenant-rani')!);

    cartService = TestBed.inject(CartService);
    cartService.loadForTenant('rani-jewels');
  });

  it('waives the delivery fee once the subtotal meets the free-delivery threshold', () => {
    cartService.add(cartItem(50));

    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;
    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(0);
  });

  it('charges the flat delivery fee when the subtotal is below the free-delivery threshold', () => {
    cartService.clear();

    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;
    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBeGreaterThan(0);
  });
});
