import { CurrencyPipe } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { CurrencyService } from '../../core/services/currency.service';
import { CartItem } from '../../core/models/cart-item.model';
import { Tenant } from '../../core/models/tenant.model';

/**
 * Regression guard for the checkout currency mismatch: the amount quoted to the shopper
 * (the "Pay" button and order-summary totals) must always match the amount and currency
 * Stripe is actually charged — i.e. the tenant's base currency — regardless of which
 * display currency the shopper has picked from the header switcher.
 */
describe('CheckoutComponent — displayed vs charged currency', () => {
  // USD/en-US base currency so the test needs no extra locale registration.
  const usdTenant: Tenant = {
    id: 'tenant-usd',
    slug: 'usd-store',
    name: 'USD Store',
    tagline: '',
    logoInitials: 'US',
    themeId: 'electric-blue',
    currency: { code: 'USD', locale: 'en-US', digitsInfo: '1.2-2' },
    address: '',
    phone: '',
    email: '',
    isActive: true
  };

  const item: CartItem = {
    productId: 'p1',
    variantId: 'v1',
    productTitle: 'Widget',
    productImageUrl: '',
    variantLabel: 'Default',
    unitPrice: 50,
    quantity: 2
  };

  let fixture: ComponentFixture<CheckoutComponent>;
  let component: CheckoutComponent;
  let currencyService: CurrencyService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    });

    // The tenant must be set before the component is constructed — it's read in a field initializer.
    TestBed.inject(TenantService).setCurrentTenant(usdTenant);
    TestBed.inject(CartService).add(item);
    currencyService = TestBed.inject(CurrencyService);

    // Deliberately avoid detectChanges(): it fires ngAfterViewInit, which loads Stripe over the network.
    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
  });

  it('quotes the pay amount in the tenant base currency even when a different display currency is selected', () => {
    // Subtotal 100 + USD flat delivery fee 5 = 105.
    expect(component.total()).toBe(105);

    currencyService.setCurrency('INR'); // shopper flips the header switcher to Rupees

    const quoted = component.formatBaseCurrency(component.total());
    expect(quoted).toBe('$105.00'); // base currency, NOT the converted ₹ amount
    expect(quoted).not.toContain('₹');
  });

  it('keeps the quoted amount identical to the amount Stripe is charged', () => {
    currencyService.setCurrency('INR');

    // The amount actually sent to Stripe (in minor units) and its currency.
    const chargedMinorUnits = (component as unknown as { toStripeAmount(total: number): number }).toStripeAmount(
      component.total()
    );
    const chargedCurrencyCode = component.tenant.currency.code;

    expect(chargedMinorUnits).toBe(10500);
    expect(chargedCurrencyCode).toBe('USD');

    // Reformatting the charged figure yields exactly what the shopper is quoted — no divergence.
    const chargedDisplay = new CurrencyPipe('en-US').transform(chargedMinorUnits / 100, chargedCurrencyCode, 'symbol', '1.2-2');
    expect(component.formatBaseCurrency(component.total())).toBe(chargedDisplay);
  });

  it('does not change the quoted amount when the display currency changes', () => {
    currencyService.setCurrency('USD');
    const inBaseCurrency = component.formatBaseCurrency(component.total());

    currencyService.setCurrency('INR');
    const afterSwitch = component.formatBaseCurrency(component.total());

    expect(afterSwitch).toBe(inBaseCurrency);
  });
});
