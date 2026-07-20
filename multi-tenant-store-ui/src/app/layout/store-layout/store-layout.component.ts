import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { ThemeService } from '../../core/services/theme.service';
import { CurrencyService } from '../../core/services/currency.service';
import { PlaceholderImageComponent } from '../../shared/components/placeholder-image/placeholder-image.component';
import { StoreCurrencyPipe } from '../../shared/pipes/store-currency.pipe';
import { FREE_DELIVERY_THRESHOLD_BY_CURRENCY } from '../../core/mock-data/commerce-settings';

@Component({
  selector: 'app-store-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule, PlaceholderImageComponent, StoreCurrencyPipe],
  templateUrl: './store-layout.component.html'
})
export class StoreLayoutComponent {
  private readonly router = inject(Router);
  readonly tenantService = inject(TenantService);
  readonly cartService = inject(CartService);
  readonly themeService = inject(ThemeService);
  readonly currencyService = inject(CurrencyService);

  searchTerm = '';
  readonly currencyMenuOpen = signal(false);

  get tenant() {
    return this.tenantService.currentTenant()!;
  }

  get freeDeliveryThreshold(): number {
    return FREE_DELIVERY_THRESHOLD_BY_CURRENCY[this.tenant.currency.code] ?? 50;
  }

  submitSearch(): void {
    const term = this.searchTerm.trim();
    this.router.navigate(['/store', this.tenant.slug, 'products'], term ? { queryParams: { q: term } } : {});
  }

  toggleCurrencyMenu(): void {
    this.currencyMenuOpen.update((open) => !open);
  }

  selectCurrency(code: string): void {
    this.currencyService.setCurrency(code);
    this.currencyMenuOpen.set(false);
  }
}
