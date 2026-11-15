import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { QuantityStepperComponent } from '../../shared/components/quantity-stepper/quantity-stepper.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { StoreCurrencyPipe } from '../../shared/pipes/store-currency.pipe';
import { FREE_DELIVERY_THRESHOLD_BY_CURRENCY, qualifiesForFreeDelivery as isSubtotalOverThreshold } from '../../core/mock-data/commerce-settings';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, QuantityStepperComponent, EmptyStateComponent, StoreCurrencyPipe],
  templateUrl: './cart.component.html'
})
export class CartComponent {
  readonly tenantService = inject(TenantService);
  readonly cartService = inject(CartService);
  readonly tenant = this.tenantService.currentTenant()!;

  readonly freeDeliveryThreshold = FREE_DELIVERY_THRESHOLD_BY_CURRENCY[this.tenant.currency.code] ?? 50;

  readonly amountToFreeDelivery = computed(() => Math.max(this.freeDeliveryThreshold - this.cartService.subtotal(), 0));
  readonly freeDeliveryProgress = computed(() => Math.min((this.cartService.subtotal() / this.freeDeliveryThreshold) * 100, 100));
  readonly qualifiesForFreeDelivery = computed(() => isSubtotalOverThreshold(this.cartService.subtotal(), this.tenant.currency.code));
}
