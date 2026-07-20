import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { Product } from '../models/product.model';
import { MOCK_CATEGORIES } from '../mock-data/categories.mock';
import { MOCK_PRODUCTS } from '../mock-data/products.mock';

export interface ProductQuery {
  search?: string;
  categoryId?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  getCategories(tenantId: string): Category[] {
    return MOCK_CATEGORIES.filter((category) => category.tenantId === tenantId);
  }

  getTopLevelCategories(tenantId: string): Category[] {
    return this.getCategories(tenantId).filter((category) => category.parentId === null);
  }

  getChildCategories(tenantId: string, parentId: string): Category[] {
    return this.getCategories(tenantId).filter((category) => category.parentId === parentId);
  }

  /** The most specific browsable categories: a top-level category's children when it has any, otherwise itself. */
  getBrowseCategories(tenantId: string): Category[] {
    const topLevel = this.getTopLevelCategories(tenantId);
    return topLevel.flatMap((category) => {
      const children = this.getChildCategories(tenantId, category.id);
      return children.length ? children : [category];
    });
  }

  /** A category and every descendant id, used so filtering by a parent also matches its children's products. */
  private getCategoryAndDescendantIds(tenantId: string, categoryId: string): Set<string> {
    const all = this.getCategories(tenantId);
    const ids = new Set<string>([categoryId]);
    let added = true;
    while (added) {
      added = false;
      for (const category of all) {
        if (category.parentId && ids.has(category.parentId) && !ids.has(category.id)) {
          ids.add(category.id);
          added = true;
        }
      }
    }
    return ids;
  }

  getProducts(tenantId: string, query: ProductQuery = {}): Product[] {
    let products = MOCK_PRODUCTS.filter((product) => product.tenantId === tenantId);

    if (query.categoryId) {
      const categoryIds = this.getCategoryAndDescendantIds(tenantId, query.categoryId);
      products = products.filter((product) => categoryIds.has(product.categoryId));
    }

    if (query.search?.trim()) {
      const term = query.search.trim().toLowerCase();
      products = products.filter((product) => product.title.toLowerCase().includes(term));
    }

    return products;
  }

  getProduct(tenantId: string, productId: string): Product | undefined {
    return MOCK_PRODUCTS.find((product) => product.tenantId === tenantId && product.id === productId);
  }
}
