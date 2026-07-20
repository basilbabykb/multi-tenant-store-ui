/**
 * Replace with your Stripe test publishable key (starts with `pk_test_`).
 * Publishable keys are safe to ship in frontend code — never put a secret key (`sk_...`) here.
 *
 * This app has no backend yet, so there's nowhere to create a real PaymentIntent — Elements
 * mounts in "deferred" mode purely to collect and validate card details. See the comment at
 * CheckoutComponent.confirmPayment() for the seam where a backend call would go.
 */
export const STRIPE_PUBLISHABLE_KEY = 'pk_test_REPLACE_WITH_YOUR_STRIPE_PUBLISHABLE_KEY';
