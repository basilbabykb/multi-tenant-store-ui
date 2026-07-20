import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Tenant } from '../models/tenant.model';
import { TenantService } from '../services/tenant.service';
import { CartService } from '../services/cart.service';
import { ThemeService } from '../services/theme.service';
import { CurrencyService } from '../services/currency.service';

/**
 * Stands in for "map subdomain -> Business record": looks up the tenant by the
 * :tenantSlug route param, scopes the cart to it, applies its configured theme,
 * resets the currency switcher to the store's own currency, and redirects to
 * /not-found for an unknown/inactive slug (mirroring an invalid subdomain).
 */
export const tenantResolver: ResolveFn<Tenant | RedirectCommand> = (route) => {
  const tenantService = inject(TenantService);
  const cartService = inject(CartService);
  const themeService = inject(ThemeService);
  const currencyService = inject(CurrencyService);
  const router = inject(Router);

  const slug = route.paramMap.get('tenantSlug') ?? '';
  const tenant = tenantService.findBySlug(slug);

  if (!tenant) {
    return new RedirectCommand(router.parseUrl('/not-found'));
  }

  tenantService.setCurrentTenant(tenant);
  cartService.loadForTenant(tenant.slug);
  themeService.applyForTenant(tenant);
  currencyService.setDefaultForTenant(tenant);
  return tenant;
};
