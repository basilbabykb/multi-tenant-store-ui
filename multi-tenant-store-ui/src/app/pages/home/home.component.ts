import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TenantService } from '../../core/services/tenant.service';
import { ProductService } from '../../core/services/product.service';
import { ThemeService } from '../../core/services/theme.service';
import { Category } from '../../core/models/category.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SealBadgeComponent } from '../../shared/components/seal-badge/seal-badge.component';
import { seededRandom } from '../../shared/utils/color-hash';
import { MOCK_TESTIMONIALS } from '../../core/mock-data/testimonials.mock';
import { FREE_DELIVERY_THRESHOLD_BY_CURRENCY } from '../../core/mock-data/commerce-settings';
import { StoreCurrencyPipe } from '../../shared/pipes/store-currency.pipe';

const FEATURED_COUNT = 4;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, FormsModule, ProductCardComponent, SealBadgeComponent, StoreCurrencyPipe],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  private readonly tenantService = inject(TenantService);
  private readonly productService = inject(ProductService);
  private readonly themeService = inject(ThemeService);

  readonly tenant = this.tenantService.currentTenant()!;
  readonly layout = this.themeService.activeTheme().layout;
  readonly categories = this.productService.getBrowseCategories(this.tenant.id);
  readonly products = this.productService.getProducts(this.tenant.id);
  readonly featuredProducts = [...this.products].reverse().slice(0, FEATURED_COUNT);
  readonly heroImageUrl = this.featuredProducts[0]?.imageUrl ?? this.products[0]?.imageUrl;

  readonly rating = (4.5 + seededRandom(`${this.tenant.slug}-rating`)() * 0.4).toFixed(1);
  readonly reviewCount = Math.floor(600 + seededRandom(`${this.tenant.slug}-reviews`)() * 2400);
  readonly freeDeliveryThreshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY[this.tenant.currency.code] ?? 50;

  readonly marqueeItems = [
    'New arrivals every week',
    'Secure checkout',
    '30-day easy returns',
    'New arrivals every week',
    'Secure checkout',
    '30-day easy returns'
  ];
  readonly testimonial = MOCK_TESTIMONIALS.find((item) => item.tenantId === this.tenant.id);

  /** 'tech' layout only — a quick value-prop strip shown over the hero instead of a lifestyle rating card. */
  readonly specHighlights = [
    { label: '2-year warranty', icon: 'shield' as const },
    { label: 'Ships in 24 hours', icon: 'truck' as const },
    { label: '0% financing available', icon: 'card' as const }
  ];

  /** 'lifestyle' layout only — a social proof grid reusing catalog imagery. */
  readonly instagramImages = this.products.slice(0, 6).map((product) => product.imageUrl);

  readonly newsletterEmail = signal('');
  readonly subscribed = signal(false);

  countInCategory(category: Category): number {
    return this.productService.getProducts(this.tenant.id, { categoryId: category.id }).length;
  }

  subscribeToNewsletter(): void {
    if (!this.newsletterEmail().trim()) {
      return;
    }
    // No real mailing list yet — this is a mock confirmation until the API is wired up.
    this.subscribed.set(true);
  }
}
