import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { CurrencyService } from '../../core/services/currency.service';
import { Tenant } from '../../core/models/tenant.model';
import { CartItem } from '../../core/models/cart-item.model';

const TEST_TENANT: Tenant = {
  id: 'tenant-test',
  slug: 'test-store',
  name: 'Test Store',
  tagline: 'Testing, tested.',
  logoInitials: 'TS',
  themeId: 'electric-blue',
  currency: { code: 'USD', locale: 'en-US', digitsInfo: '1.2-2' },
  address: '1 Test Way',
  phone: '555-0100',
  email: 'hello@test-store.example',
  isActive: true
};

const TEST_ITEM: CartItem = {
  productId: 'p1',
  variantId: 'v1',
  productTitle: 'Widget',
  productImageUrl: '/widget.png',
  variantLabel: 'Default',
  unitPrice: 40,
  quantity: 1
};

describe('CheckoutComponent', () => {
  let cartService: CartService;
  let currencyService: CurrencyService;
  let component: CheckoutComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [{ provide: Router, useValue: { navigate: () => Promise.resolve(true) } }]
    });

    TestBed.inject(TenantService).setCurrentTenant(TEST_TENANT);

    cartService = TestBed.inject(CartService);
    cartService.add(TEST_ITEM);

    currencyService = TestBed.inject(CurrencyService);

    // Note: fixture.detectChanges() is deliberately never called in this spec — it would run
    // ngAfterViewInit, which loads the real Stripe.js script. These tests only exercise the
    // total/charge-amount computations, so the component instance alone is enough.
    component = TestBed.createComponent(CheckoutComponent).componentInstance;
  });

  it('charges the un-converted base total when the display currency matches the tenant currency', () => {
    expect(component.total()).toBe(45); // 40 subtotal + 5 flat delivery fee
    expect(component.chargeCurrency().code).toBe('USD');
    expect(component.chargeAmount()).toBe(45);
  });

  it('charges the amount converted into the selected display currency once the shopper switches currency', () => {
    currencyService.setCurrency('INR');

    expect(component.total()).toBe(45);
    expect(component.chargeCurrency().code).toBe('INR');
    // 45 USD * 83 INR-per-USD, matching the amount shown by the storeCurrency pipe.
    expect(component.chargeAmount()).toBeCloseTo(45 * 83, 5);
  });

  it('keeps the charge amount in sync with the display currency as it changes again', () => {
    currencyService.setCurrency('INR');
    expect(component.chargeCurrency().code).toBe('INR');

    currencyService.setCurrency('GBP');
    expect(component.chargeCurrency().code).toBe('GBP');
    expect(component.chargeAmount()).toBeCloseTo(45 * 0.79, 5);
  });
});
