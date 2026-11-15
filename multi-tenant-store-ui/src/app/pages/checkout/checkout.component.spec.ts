import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { CheckoutComponent } from './checkout.component';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { CurrencyService } from '../../core/services/currency.service';
import { Tenant } from '../../core/models/tenant.model';

const INR_TENANT: Tenant = {
  id: 'tenant-test',
  slug: 'test-store',
  name: 'Test Store',
  tagline: '',
  logoInitials: 'TS',
  themeId: 'electric-blue',
  currency: { code: 'INR', locale: 'en-IN', digitsInfo: '1.0-2' },
  address: '',
  phone: '',
  email: '',
  isActive: true
};

describe('CheckoutComponent', () => {
  let tenantService: TenantService;
  let cartService: CartService;
  let currencyService: CurrencyService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    tenantService = TestBed.inject(TenantService);
    cartService = TestBed.inject(CartService);
    currencyService = TestBed.inject(CurrencyService);

    tenantService.setCurrentTenant(INR_TENANT);
    cartService.loadForTenant(INR_TENANT.slug);
    cartService.add({
      productId: 'product-1',
      variantId: 'variant-1',
      productTitle: 'Test product',
      productImageUrl: '',
      variantLabel: 'Default',
      unitPrice: 830,
      quantity: 1
    });
  });

  afterEach(() => {
    cartService.clear();
  });

  it('renders the pay button and totals in the tenant base currency, not the shopper-selected display currency', () => {
    // Shopper switched the header currency selector to USD while the tenant charges in INR.
    currencyService.setCurrency('USD');

    const fixture = TestBed.createComponent(CheckoutComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    const compiled = fixture.nativeElement as HTMLElement;

    // total() is in the tenant's base currency (INR); Stripe is always initialized with this same
    // amount/currency, so every displayed price must be formatted as INR too, never converted to USD.
    const expectedTotal = component.formatBase(component.total())!;
    expect(expectedTotal).toContain('₹');
    expect(expectedTotal).not.toContain('$');

    const payButton = Array.from(compiled.querySelectorAll('button')).find((button) => button.textContent?.includes('Pay'));
    expect(payButton?.textContent).toContain(expectedTotal);
    expect(payButton?.textContent).not.toContain('$');
  });
});
