import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, computed, effect, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Stripe, StripeElements, StripePaymentElement, loadStripe } from '@stripe/stripe-js';
import { TenantService } from '../../core/services/tenant.service';
import { CartService } from '../../core/services/cart.service';
import { CurrencyService } from '../../core/services/currency.service';
import { OrderService } from '../../core/services/order.service';
import { AddressLookupService } from '../../core/services/address-lookup.service';
import { FulfillmentMethod } from '../../core/models/order.model';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { FLAT_DELIVERY_FEE_BY_CURRENCY } from '../../core/mock-data/commerce-settings';
import { StoreCurrencyPipe } from '../../shared/pipes/store-currency.pipe';
import { STRIPE_PUBLISHABLE_KEY } from '../../core/config/stripe.config';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [FormsModule, RouterLink, EmptyStateComponent, StoreCurrencyPipe],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent implements AfterViewInit, OnDestroy {
  @ViewChild('paymentElementRef') private readonly paymentElementRef?: ElementRef<HTMLDivElement>;

  private readonly router = inject(Router);
  private readonly orderService = inject(OrderService);
  private readonly addressLookupService = inject(AddressLookupService);
  readonly tenantService = inject(TenantService);
  readonly cartService = inject(CartService);
  readonly currencyService = inject(CurrencyService);

  readonly tenant = this.tenantService.currentTenant()!;
  readonly flatDeliveryFee = FLAT_DELIVERY_FEE_BY_CURRENCY[this.tenant.currency.code] ?? 5;

  readonly customerName = signal('');
  readonly customerEmail = signal('');
  readonly customerPhone = signal('');
  readonly fulfillmentMethod = signal<FulfillmentMethod>('delivery');
  readonly isProcessing = signal(false);
  readonly attemptedSubmit = signal(false);

  readonly postcode = signal('');
  readonly addressLine1 = signal('');
  readonly addressLine2 = signal('');
  readonly city = signal('');
  readonly county = signal('');
  readonly isLookingUpPostcode = signal(false);
  readonly postcodeLookupError = signal<string | null>(null);
  readonly postcodeFound = signal(false);

  readonly stripeReady = signal(false);
  readonly stripeError = signal<string | null>(null);
  readonly paymentError = signal<string | null>(null);

  private stripe: Stripe | null = null;
  private elements: StripeElements | null = null;
  private paymentElement: StripePaymentElement | null = null;

  readonly deliveryFee = computed(() => (this.fulfillmentMethod() === 'delivery' ? this.flatDeliveryFee : 0));
  readonly total = computed(() => this.cartService.subtotal() + this.deliveryFee());

  // The amount actually charged/recorded must match what the shopper sees, which is rendered in the
  // display currency picked from the header switcher. Convert the tenant-base total into that currency.
  readonly payableTotal = computed(() => this.toSelectedCurrency(this.total()));

  private readonly emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  readonly emailInvalid = computed(() => !this.emailPattern.test(this.customerEmail().trim()));

  readonly isFormValid = computed(
    () =>
      this.customerName().trim().length > 0 &&
      this.emailPattern.test(this.customerEmail().trim()) &&
      this.customerPhone().trim().length > 0 &&
      (this.fulfillmentMethod() === 'collection' ||
        (this.addressLine1().trim().length > 0 && this.city().trim().length > 0 && this.postcode().trim().length > 0))
  );

  constructor() {
    // Keep Stripe's amount and currency in sync whenever the delivery/collection toggle changes the
    // total or the shopper switches the display currency in the header. Only once the element has
    // actually mounted — calling update() on a not-yet-ready or errored Elements instance throws.
    effect(() => {
      const amount = this.toStripeAmount(this.payableTotal());
      const currency = this.currencyService.selectedCurrency().code.toLowerCase();
      if (this.stripeReady()) {
        this.elements?.update({ amount, currency });
      }
    });
  }

  async ngAfterViewInit(): Promise<void> {
    if (this.cartService.cartItems().length === 0 || !this.paymentElementRef) {
      return;
    }

    try {
      this.stripe = await loadStripe(STRIPE_PUBLISHABLE_KEY);
      if (!this.stripe) {
        throw new Error('Stripe failed to initialize — check the publishable key in stripe.config.ts.');
      }

      this.elements = this.stripe.elements({
        mode: 'payment',
        amount: this.toStripeAmount(this.payableTotal()),
        currency: this.currencyService.selectedCurrency().code.toLowerCase(),
        appearance: { variables: { colorPrimary: this.brandPrimaryHex() } }
      });

      this.paymentElement = this.elements.create('payment');
      this.paymentElement.mount(this.paymentElementRef.nativeElement);
      this.paymentElement.on('ready', () => this.stripeReady.set(true));
      this.paymentElement.on('loaderror', (event) => this.stripeError.set(event.error.message ?? 'Could not load the payment form.'));
    } catch (error) {
      this.stripeError.set(error instanceof Error ? error.message : 'Could not load the payment form.');
    }
  }

  async findAddress(): Promise<void> {
    this.postcodeLookupError.set(null);
    this.postcodeFound.set(false);
    this.isLookingUpPostcode.set(true);
    try {
      const result = await this.addressLookupService.lookupPostcode(this.postcode());
      this.postcode.set(result.postcode);
      this.city.set(result.town);
      this.county.set(result.county ?? '');
      this.postcodeFound.set(true);
    } catch (error) {
      this.postcodeLookupError.set(error instanceof Error ? error.message : 'Something went wrong.');
    } finally {
      this.isLookingUpPostcode.set(false);
    }
  }

  ngOnDestroy(): void {
    // The element can already be gone if it never finished loading (e.g. a bad key) — unmount() throws in that case.
    try {
      this.paymentElement?.unmount();
    } catch {
      // Nothing to clean up.
    }
  }

  submit(): void {
    this.attemptedSubmit.set(true);
    this.paymentError.set(null);
    if (!this.isFormValid() || this.cartService.cartItems().length === 0) {
      return;
    }

    this.isProcessing.set(true);
    this.confirmPayment();
  }

  private async confirmPayment(): Promise<void> {
    if (this.elements && this.stripeReady()) {
      // Real Stripe client-side validation (card number/expiry/CVC completeness) — no network charge yet.
      const { error } = await this.elements.submit();
      if (error) {
        this.paymentError.set(error.message ?? 'Please check your payment details.');
        this.isProcessing.set(false);
        return;
      }
    }

    // Simulated charge — this app has no backend to create/confirm a real PaymentIntent yet.
    // A real integration calls your server here to create a PaymentIntent, then
    // `stripe.confirmPayment({ elements, clientSecret, confirmParams })` with the result.
    setTimeout(() => {
      const order = this.orderService.createOrder({
        tenantId: this.tenant.id,
        tenantSlug: this.tenant.slug,
        items: this.cartService.cartItems(),
        customerName: this.customerName().trim(),
        customerEmail: this.customerEmail().trim(),
        customerPhone: this.customerPhone().trim(),
        customerAddress: this.fulfillmentMethod() === 'delivery' ? this.formatAddress() : 'Collection in store',
        fulfillmentMethod: this.fulfillmentMethod(),
        currency: this.currencyService.selectedCurrency().code,
        subtotal: this.toSelectedCurrency(this.cartService.subtotal()),
        deliveryFee: this.toSelectedCurrency(this.deliveryFee())
      });

      this.cartService.clear();
      this.isProcessing.set(false);
      this.router.navigate(['/store', this.tenant.slug, 'order-confirmation', order.id]);
    }, 900);
  }

  private formatAddress(): string {
    return [this.addressLine1(), this.addressLine2(), this.city(), this.county(), this.postcode().toUpperCase()]
      .map((part) => part.trim())
      .filter(Boolean)
      .join(', ');
  }

  /** Converts a tenant-base amount into the shopper's selected display currency (mock rates). */
  private toSelectedCurrency(baseAmount: number): number {
    return this.currencyService.convert(baseAmount, this.tenant.currency.code);
  }

  private toStripeAmount(total: number): number {
    return Math.round(total * 100);
  }

  private brandPrimaryHex(): string {
    const value = getComputedStyle(document.documentElement).getPropertyValue('--brand-primary').trim();
    return value || '#0f172a';
  }
}
