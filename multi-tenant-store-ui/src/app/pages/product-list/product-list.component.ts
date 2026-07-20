import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { TenantService } from '../../core/services/tenant.service';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [FormsModule, ProductCardComponent, EmptyStateComponent],
  templateUrl: './product-list.component.html'
})
export class ProductListComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tenantService = inject(TenantService);
  private readonly productService = inject(ProductService);

  readonly tenant = this.tenantService.currentTenant()!;
  readonly browseCategories = this.productService.getBrowseCategories(this.tenant.id);

  readonly searchTerm = signal(this.route.snapshot.queryParamMap.get('q') ?? '');
  readonly selectedCategoryId = signal<string | null>(this.route.snapshot.queryParamMap.get('category'));
  readonly inStockOnly = signal(false);
  readonly sortBy = signal<SortOption>('featured');

  private readonly filteredProducts = computed(() =>
    this.productService.getProducts(this.tenant.id, {
      search: this.searchTerm(),
      categoryId: this.selectedCategoryId() ?? undefined
    })
  );

  readonly products = computed(() => {
    let products = this.filteredProducts();
    if (this.inStockOnly()) {
      products = products.filter((product) => product.inStock);
    }
    return this.sortProducts(products, this.sortBy());
  });

  readonly selectedCategoryName = computed(
    () => this.browseCategories.find((category) => category.id === this.selectedCategoryId())?.name
  );

  countInCategory(categoryId: string): number {
    return this.productService.getProducts(this.tenant.id, { categoryId }).length;
  }

  selectCategory(categoryId: string | null): void {
    this.selectedCategoryId.set(categoryId);
  }

  clearSearch(): void {
    this.searchTerm.set('');
  }

  clearAllFilters(): void {
    this.searchTerm.set('');
    this.selectedCategoryId.set(null);
    this.inStockOnly.set(false);
  }

  private sortProducts(products: Product[], sort: SortOption): Product[] {
    const sorted = [...products];
    switch (sort) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return sorted;
    }
  }
}
