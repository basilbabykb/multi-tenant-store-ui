import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart-item.model';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';

function usdCartItem(unitPrice: number): CartItem {
  return {
    productId: 'product-1',
    variantId: `variant-${unitPrice}`,
    productTitle: 'Test Product',
    productImageUrl: '',
    variantLabel: 'Default',
    unitPrice,
    quantity: 1
  };
}

describe('CheckoutComponent delivery fee', () => {
  let cartService: CartService;

  function createComponent(): CheckoutComponent {
    const tenantService = TestBed.inject(TenantService);
    tenantService.setCurrentTenant(MOCK_TENANTS.find((tenant) => tenant.currency.code === 'USD')!);
    return TestBed.createComponent(CheckoutComponent).componentInstance;
  }

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    });
    cartService = TestBed.inject(CartService);
    cartService.loadForTenant('aurora-electronics');
  });

  it('charges the flat delivery fee when the subtotal is below the free-delivery threshold', () => {
    cartService.add(usdCartItem(30));
    const component = createComponent();

    expect(component.deliveryFee()).toBe(5);
  });

  it('waives the delivery fee when the subtotal exactly meets the free-delivery threshold', () => {
    cartService.add(usdCartItem(50));
    const component = createComponent();

    expect(component.deliveryFee()).toBe(0);
  });

  it('waives the delivery fee when the subtotal is above the free-delivery threshold', () => {
    cartService.add(usdCartItem(75));
    const component = createComponent();

    expect(component.deliveryFee()).toBe(0);
  });

  it('never charges a delivery fee for collection, regardless of subtotal', () => {
    cartService.add(usdCartItem(30));
    const component = createComponent();
    component.fulfillmentMethod.set('collection');

    expect(component.deliveryFee()).toBe(0);
  });
});
