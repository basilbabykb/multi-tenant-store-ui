import { CurrencyPipe } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CartItem } from '../../core/models/cart-item.model';
import { Tenant } from '../../core/models/tenant.model';
import { CartService } from '../../core/services/cart.service';
import { CurrencyService } from '../../core/services/currency.service';
import { TenantService } from '../../core/services/tenant.service';
import { CheckoutComponent } from './checkout.component';

describe('CheckoutComponent currency consistency', () => {
  const tenant: Tenant = {
    id: 'tenant-rani',
    slug: 'rani-jewels',
    name: 'V Collections',
    tagline: 'Handcrafted Indian-style jewellery, with free UK delivery.',
    logoInitials: 'VC',
    themeId: 'royal-gold',
    currency: { code: 'GBP', locale: 'en-GB', digitsInfo: '1.2-2' },
    address: '14 Silver Street, Leicester, LE1 5DN',
    phone: '+44 116 496 0182',
    email: 'hello@vcollections.example',
    isActive: true
  };

  const cartItem: CartItem = {
    productId: 'necklace',
    variantId: 'necklace-gold',
    productTitle: 'Gold Necklace',
    productImageUrl: '',
    variantLabel: 'Default',
    unitPrice: 54,
    quantity: 1
  };

  let tenantService: TenantService;
  let cartService: CartService;
  let currencyService: CurrencyService;
  let component: CheckoutComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    });

    tenantService = TestBed.inject(TenantService);
    cartService = TestBed.inject(CartService);
    currencyService = TestBed.inject(CurrencyService);

    cartService.loadForTenant(tenant.slug);
    cartService.clear();
    cartService.add(cartItem);
    tenantService.setCurrentTenant(tenant);
    currencyService.setDefaultForTenant(tenant);

    component = TestBed.createComponent(CheckoutComponent).componentInstance;
  });

  it('keeps the displayed Pay total pinned to the amount/currency Stripe is charged, even after the shopper switches display currency', () => {
    // Same values CheckoutComponent.ngAfterViewInit() feeds into stripe.elements({ amount, currency }).
    const stripeAmount = () => Math.round(component.total() * 100);
    const stripeCurrency = () => tenant.currency.code.toLowerCase();
    const expectedDisplay = (): string =>
      new CurrencyPipe(tenant.currency.locale).transform(component.total(), tenant.currency.code, 'symbol', tenant.currency.digitsInfo) ?? '';

    currencyService.setCurrency('GBP');
    const baselineAmount = stripeAmount();
    const baselineCurrency = stripeCurrency();
    expect(component.formatBaseCurrency(component.total())).toBe(expectedDisplay());

    // Shopper switches the header's display currency away from the tenant's base currency.
    currencyService.setCurrency('USD');

    expect(stripeAmount()).toBe(baselineAmount);
    expect(stripeCurrency()).toBe(baselineCurrency);
    expect(component.formatBaseCurrency(component.total())).toBe(expectedDisplay());
  });
});
