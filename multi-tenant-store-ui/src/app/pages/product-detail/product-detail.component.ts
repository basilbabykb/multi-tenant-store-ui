import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { TenantService } from '../../core/services/tenant.service';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { QuantityStepperComponent } from '../../shared/components/quantity-stepper/quantity-stepper.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { StoreCurrencyPipe } from '../../shared/pipes/store-currency.pipe';
import { swatchColor } from '../../shared/utils/color-swatch';

const RELATED_COUNT = 4;

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, QuantityStepperComponent, ProductCardComponent, StoreCurrencyPipe],
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tenantService = inject(TenantService);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  readonly tenant = this.tenantService.currentTenant()!;

  private readonly productId = toSignal(this.route.paramMap.pipe(map((params) => params.get('productId') ?? '')), {
    requireSync: true
  });

  readonly product = computed(() => this.productService.getProduct(this.tenant.id, this.productId()));

  readonly category = computed(() => {
    const product = this.product();
    if (!product) {
      return undefined;
    }
    return this.productService.getCategories(this.tenant.id).find((category) => category.id === product.categoryId);
  });

  readonly relatedProducts = computed(() => {
    const product = this.product();
    if (!product) {
      return [];
    }
    return this.productService
      .getProducts(this.tenant.id, { categoryId: product.categoryId })
      .filter((candidate) => candidate.id !== product.id)
      .slice(0, RELATED_COUNT);
  });

  readonly colors = computed(() => [...new Set(this.product()?.variants.map((variant) => variant.color) ?? [])]);
  readonly sizes = computed(() => [...new Set(this.product()?.variants.map((variant) => variant.size) ?? [])]);

  readonly selectedColor = signal<string | null>(null);
  readonly selectedSize = signal<string | null>(null);
  readonly quantity = signal(1);
  readonly justAdded = signal(false);
  readonly activeTab = signal<'description' | 'shipping'>('description');

  constructor() {
    effect(
      () => {
        this.product();
        this.resetSelection();
      },
      { allowSignalWrites: true }
    );
  }

  private resetSelection(): void {
    this.selectedColor.set(this.colors()[0] ?? null);
    this.selectedSize.set(this.sizes()[0] ?? null);
    this.quantity.set(1);
    this.activeTab.set('description');
  }

  readonly selectedVariant = computed(() =>
    this.product()?.variants.find((variant) => variant.color === this.selectedColor() && variant.size === this.selectedSize())
  );

  readonly displayPrice = computed(() => {
    const product = this.product();
    const variant = this.selectedVariant();
    if (!product) {
      return 0;
    }
    return variant?.priceOverride ?? product.price;
  });

  readonly discountPercent = computed(() => {
    const product = this.product();
    if (!product?.compareAtPrice || product.compareAtPrice <= this.displayPrice()) {
      return 0;
    }
    return Math.round((1 - this.displayPrice() / product.compareAtPrice) * 100);
  });

  swatchFor(color: string): string | null {
    return swatchColor(color);
  }

  addToCart(): void {
    const product = this.product();
    const variant = this.selectedVariant();
    if (!product || !variant || !variant.inStock) {
      return;
    }
    this.cartService.add({
      productId: product.id,
      variantId: variant.id,
      productTitle: product.title,
      productImageUrl: product.imageUrl,
      variantLabel: `${variant.color} / ${variant.size}`,
      unitPrice: variant.priceOverride ?? product.price,
      quantity: this.quantity()
    });
    this.justAdded.set(true);
    this.quantity.set(1);
    setTimeout(() => this.justAdded.set(false), 2000);
  }
}
