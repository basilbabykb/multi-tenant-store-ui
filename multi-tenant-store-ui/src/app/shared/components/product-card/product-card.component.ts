import { Component, Input, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { StoreCurrencyPipe } from '../../pipes/store-currency.pipe';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, StoreCurrencyPipe],
  templateUrl: './product-card.component.html'
})
export class ProductCardComponent {
  private readonly cartService = inject(CartService);
  private readonly productSignal = signal<Product | null>(null);

  @Input({ required: true })
  set product(value: Product) {
    this.productSignal.set(value);
  }
  get product(): Product {
    return this.productSignal()!;
  }

  @Input({ required: true }) tenantSlug!: string;

  readonly minPrice = computed(() => {
    const product = this.productSignal();
    if (!product) {
      return 0;
    }
    const prices = product.variants.map((variant) => variant.priceOverride ?? product.price);
    return Math.min(...(prices.length ? prices : [product.price]));
  });

  readonly showFromPrefix = computed(() => {
    const product = this.productSignal();
    if (!product) {
      return false;
    }
    const prices = product.variants.map((variant) => variant.priceOverride ?? product.price);
    return new Set(prices.length ? prices : [product.price]).size > 1;
  });

  readonly onSale = computed(() => {
    const product = this.productSignal();
    return !!product?.compareAtPrice && product.compareAtPrice > product.price;
  });

  /** Quick-add is only offered when there's a single variant to add — otherwise the shopper needs the detail page to choose one. */
  readonly quickAddVariant = computed(() => {
    const product = this.productSignal();
    return product?.variants.length === 1 ? product.variants[0] : null;
  });

  readonly justAdded = signal(false);

  quickAdd(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    const variant = this.quickAddVariant();
    if (!variant?.inStock) {
      return;
    }
    this.cartService.add({
      productId: this.product.id,
      variantId: variant.id,
      productTitle: this.product.title,
      productImageUrl: this.product.imageUrl,
      variantLabel: `${variant.color} / ${variant.size}`,
      unitPrice: variant.priceOverride ?? this.product.price,
      quantity: 1
    });
    this.justAdded.set(true);
    setTimeout(() => this.justAdded.set(false), 1500);
  }
}
