import { TestBed } from '@angular/core/testing';
import { runInInjectionContext, Injector } from '@angular/core';
import { BaseCurrencyPipe } from './base-currency.pipe';
import { TenantService } from '../../core/services/tenant.service';
import { CurrencyService } from '../../core/services/currency.service';
import { Tenant } from '../../core/models/tenant.model';

const GBP_TENANT: Tenant = {
  id: 't1',
  slug: 'demo',
  name: 'Demo Store',
  tagline: '',
  logoInitials: 'DS',
  themeId: 'default',
  currency: { code: 'GBP', locale: 'en-US', digitsInfo: '1.2-2' },
  address: '',
  phone: '',
  email: '',
  isActive: true
};

describe('BaseCurrencyPipe', () => {
  let injector: Injector;
  let tenantService: TenantService;
  let currencyService: CurrencyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    injector = TestBed.inject(Injector);
    tenantService = TestBed.inject(TenantService);
    currencyService = TestBed.inject(CurrencyService);
    tenantService.setCurrentTenant(GBP_TENANT);
  });

  function transform(amount: number | null | undefined): string | null {
    return runInInjectionContext(injector, () => new BaseCurrencyPipe().transform(amount));
  }

  it('formats in the tenant base currency', () => {
    expect(transform(150)).toBe('£150.00');
  });

  it('ignores the shopper-selected display currency (matches what Stripe charges)', () => {
    // Switcher set to INR, but checkout amounts must stay pinned to the GBP base currency.
    currencyService.setCurrency('INR');
    expect(transform(150)).toBe('£150.00');
  });

  it('returns null for a nullish amount', () => {
    expect(transform(null)).toBeNull();
    expect(transform(undefined)).toBeNull();
  });
});
