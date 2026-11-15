import { CurrencyPipe } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { CheckoutComponent } from './checkout.component';
import { CartService } from '../../core/services/cart.service';
import { CurrencyService } from '../../core/services/currency.service';
import { TenantService } from '../../core/services/tenant.service';
import { StoreCurrencyPipe } from '../../shared/pipes/store-currency.pipe';
import { CartItem } from '../../core/models/cart-item.model';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';

describe('CheckoutComponent — currency parity between displayed total and Stripe', () => {
  let fixture: ComponentFixture<CheckoutComponent>;
  let component: CheckoutComponent;
  let currencyService: CurrencyService;

  // A USD-base tenant, so selecting a different display currency exercises the conversion.
  const usdTenant = MOCK_TENANTS.find((tenant) => tenant.currency.code === 'USD')!;

  const item: CartItem = {
    productId: 'p1',
    variantId: 'v1',
    productTitle: 'Test product',
    productImageUrl: '',
    variantLabel: 'Default',
    unitPrice: 100,
    quantity: 1
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    // The component reads currentTenant() in a field initializer, so the tenant must be set first.
    TestBed.inject(TenantService).setCurrentTenant(usdTenant);
    TestBed.inject(CartService).add({ ...item });
    currencyService = TestBed.inject(CurrencyService);

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
    // Collection has no delivery fee, isolating the assertion to the currency conversion.
    component.fulfillmentMethod.set('collection');
  });

  it('feeds Stripe the amount and currency the shopper actually sees, not the tenant base', () => {
    // Shopper switches the header currency to INR while on a USD store.
    currencyService.setCurrency('INR');

    const displayCurrency = component.paymentCurrency();
    expect(displayCurrency.code).toBe('INR');

    // Stripe's currency code matches the selected display currency, not tenant.currency.code ('USD').
    expect(component.stripeCurrency()).toBe('inr');

    // Stripe's amount is the converted display amount ($100 -> ₹8,300), not the raw base total().
    const displayedTotal = currencyService.convert(component.total(), usdTenant.currency.code);
    expect(component.paymentAmount()).toBe(displayedTotal);
    expect(component.stripeAmount()).toBe(Math.round(displayedTotal * 100));

    // The exact string the button renders (via StoreCurrencyPipe) must equal the Stripe amount,
    // formatted back from its minor units in the same currency.
    const displayedString = TestBed.runInInjectionContext(() => new StoreCurrencyPipe().transform(component.total()));
    const stripeFormatted = new CurrencyPipe(displayCurrency.locale).transform(
      component.stripeAmount() / 100,
      displayCurrency.code,
      'symbol',
      displayCurrency.digitsInfo
    );
    expect(stripeFormatted).toBe(displayedString);
  });

  it('keeps the displayed total and Stripe amount in agreement in the tenant base currency', () => {
    // Default display currency is the tenant base (USD): amount unchanged, code lower-cased.
    expect(component.stripeCurrency()).toBe('usd');
    expect(component.stripeAmount()).toBe(Math.round(component.total() * 100));

    const displayedString = TestBed.runInInjectionContext(() => new StoreCurrencyPipe().transform(component.total()));
    const stripeFormatted = new CurrencyPipe(usdTenant.currency.locale).transform(
      component.stripeAmount() / 100,
      component.paymentCurrency().code,
      'symbol',
      component.paymentCurrency().digitsInfo
    );
    expect(stripeFormatted).toBe(displayedString);
  });
});
