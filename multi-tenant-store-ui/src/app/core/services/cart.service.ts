import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../models/cart-item.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly items = signal<CartItem[]>([]);
  private tenantSlug: string | null = null;

  readonly cartItems = this.items.asReadonly();
  readonly itemCount = computed(() => this.items().reduce((sum, item) => sum + item.quantity, 0));
  readonly subtotal = computed(() => this.items().reduce((sum, item) => sum + item.unitPrice * item.quantity, 0));

  /** Switches the cart's storage scope to the given tenant, isolating it from every other tenant's cart. */
  loadForTenant(tenantSlug: string): void {
    if (this.tenantSlug === tenantSlug) {
      return;
    }
    this.tenantSlug = tenantSlug;
    this.items.set(this.readFromStorage(tenantSlug));
  }

  add(item: CartItem): void {
    const existing = this.items().find((i) => i.variantId === item.variantId);
    if (existing) {
      this.updateQuantity(item.variantId, existing.quantity + item.quantity);
      return;
    }
    this.items.update((current) => [...current, item]);
    this.persist();
  }

  updateQuantity(variantId: string, quantity: number): void {
    if (quantity <= 0) {
      this.remove(variantId);
      return;
    }
    this.items.update((current) => current.map((item) => (item.variantId === variantId ? { ...item, quantity } : item)));
    this.persist();
  }

  remove(variantId: string): void {
    this.items.update((current) => current.filter((item) => item.variantId !== variantId));
    this.persist();
  }

  clear(): void {
    this.items.set([]);
    this.persist();
  }

  private readFromStorage(tenantSlug: string): CartItem[] {
    const key = this.storageKey(tenantSlug);
    const raw = localStorage.getItem(key);
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        localStorage.removeItem(key);
        return [];
      }
      return parsed as CartItem[];
    } catch {
      localStorage.removeItem(key);
      return [];
    }
  }

  private persist(): void {
    if (!this.tenantSlug) {
      return;
    }
    localStorage.setItem(this.storageKey(this.tenantSlug), JSON.stringify(this.items()));
  }

  private storageKey(tenantSlug: string): string {
    return `cart::${tenantSlug}`;
  }
}
