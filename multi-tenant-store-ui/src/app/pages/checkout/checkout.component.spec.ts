import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { CurrencyService } from '../../core/services/currency.service';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';
import { CartItem } from '../../core/models/cart-item.model';

describe('CheckoutComponent', () => {
  let tenantService: TenantService;
  let cartService: CartService;
  let currencyService: CurrencyService;

  const cartItem: CartItem = {
    productId: 'prod-1',
    variantId: 'variant-1',
    productTitle: 'Widget',
    productImageUrl: 'widget.png',
    variantLabel: 'Small',
    unitPrice: 100,
    quantity: 1
  };

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    tenantService = TestBed.inject(TenantService);
    cartService = TestBed.inject(CartService);
    currencyService = TestBed.inject(CurrencyService);

    // Aurora Electronics is priced in USD.
    tenantService.setCurrentTenant(MOCK_TENANTS.find((tenant) => tenant.id === 'tenant-aurora')!);
    cartService.loadForTenant('checkout-component-spec');
    cartService.add(cartItem);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('computes the total as cart subtotal plus the delivery fee', () => {
    // Not calling fixture.detectChanges() here on purpose: it would run ngAfterViewInit,
    // which loads the real Stripe SDK. The signals under test don't depend on the view.
    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;

    expect(component.total()).toBe(cartItem.unitPrice * cartItem.quantity + component.flatDeliveryFee);
  });

  it('keeps the Stripe charge amount/currency equal to the base total when no currency switch happened', () => {
    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;

    expect(currencyService.selectedCurrency().code).toBe('USD');
    expect(component.tenant.currency.code).toBe('USD');
    expect(component.displayCurrency().code).toBe('USD');
    expect(component.displayTotal()).toBe(component.total());
  });

  it('reconciles the Stripe charge amount/currency with the shopper-selected display currency', () => {
    const fixture = TestBed.createComponent(CheckoutComponent);
    const component = fixture.componentInstance;

    currencyService.setCurrency('INR');

    expect(component.displayCurrency().code).toBe('INR');
    // USD -> INR at perUsd 83, matching what StoreCurrencyPipe shows on the "Pay" button.
    expect(component.displayTotal()).toBe(component.total() * 83);
    expect(component.displayTotal()).toBe(currencyService.convert(component.total(), component.tenant.currency.code));
  });
});
