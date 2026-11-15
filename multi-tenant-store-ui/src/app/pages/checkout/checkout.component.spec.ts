import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';
import { CartItem } from '../../core/models/cart-item.model';

describe('CheckoutComponent', () => {
  let tenantService: TenantService;
  let cartService: CartService;

  const usdTenant = MOCK_TENANTS.find((tenant) => tenant.currency.code === 'USD')!;

  const item = (unitPrice: number): CartItem => ({
    productId: 'product-1',
    variantId: 'variant-1',
    productTitle: 'Test Product',
    productImageUrl: '',
    variantLabel: '',
    unitPrice,
    quantity: 1
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    tenantService = TestBed.inject(TenantService);
    tenantService.setCurrentTenant(usdTenant);
    cartService = TestBed.inject(CartService);
  });

  it('charges the flat delivery fee when the subtotal is below the free-delivery threshold', () => {
    cartService.add(item(20));

    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;
    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(component.flatDeliveryFee);
    expect(component.total()).toBe(cartService.subtotal() + component.flatDeliveryFee);
  });

  it('waives the delivery fee once the subtotal reaches the free-delivery threshold', () => {
    cartService.add(item(50));

    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;
    component.fulfillmentMethod.set('delivery');

    expect(component.deliveryFee()).toBe(0);
    expect(component.total()).toBe(cartService.subtotal());
  });

  it('does not charge a delivery fee for in-store collection regardless of subtotal', () => {
    cartService.add(item(20));

    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;
    component.fulfillmentMethod.set('collection');

    expect(component.deliveryFee()).toBe(0);
    expect(component.total()).toBe(cartService.subtotal());
  });
});
