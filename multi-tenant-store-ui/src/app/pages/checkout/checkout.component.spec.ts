import { TestBed } from '@angular/core/testing';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';

describe('CheckoutComponent', () => {
  let tenantService: TenantService;
  let cartService: CartService;

  const usdTenant = MOCK_TENANTS.find((tenant) => tenant.currency.code === 'USD')!;

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [CheckoutComponent]
    }).compileComponents();

    tenantService = TestBed.inject(TenantService);
    cartService = TestBed.inject(CartService);
    tenantService.setCurrentTenant(usdTenant);
    cartService.loadForTenant(usdTenant.slug);
  });

  function addItem(unitPrice: number): void {
    cartService.add({
      productId: 'p1',
      variantId: 'v1',
      productTitle: 'Test product',
      productImageUrl: '',
      variantLabel: 'Default',
      unitPrice,
      quantity: 1
    });
  }

  it('charges the flat delivery fee when the subtotal is just below the free-delivery threshold', () => {
    addItem(49.99);
    const component = TestBed.createComponent(CheckoutComponent).componentInstance;

    expect(component.deliveryFee()).toBe(5);
    expect(component.total()).toBe(54.99);
  });

  it('waives the delivery fee once the subtotal exactly meets the free-delivery threshold', () => {
    addItem(50);
    const component = TestBed.createComponent(CheckoutComponent).componentInstance;

    expect(component.deliveryFee()).toBe(0);
    expect(component.total()).toBe(50);
  });

  it('never charges a delivery fee for collection orders, regardless of subtotal', () => {
    addItem(10);
    const component = TestBed.createComponent(CheckoutComponent).componentInstance;
    component.fulfillmentMethod.set('collection');

    expect(component.deliveryFee()).toBe(0);
  });
});
