import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { TenantService } from '../../core/services/tenant.service';
import { OrderService } from '../../core/services/order.service';
import { StoreCurrencyPipe } from '../../shared/pipes/store-currency.pipe';
import { CurrencyByCodePipe } from '../../shared/pipes/currency-by-code.pipe';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [RouterLink, StoreCurrencyPipe, CurrencyByCodePipe],
  templateUrl: './order-confirmation.component.html'
})
export class OrderConfirmationComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly tenantService = inject(TenantService);
  private readonly orderService = inject(OrderService);

  readonly tenant = this.tenantService.currentTenant()!;

  private readonly orderId = toSignal(this.route.paramMap.pipe(map((params) => params.get('orderId') ?? '')), {
    requireSync: true
  });

  readonly order = computed(() => this.orderService.getOrder(this.tenant.slug, this.orderId()));
}
