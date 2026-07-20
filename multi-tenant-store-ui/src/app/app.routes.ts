import { Routes } from '@angular/router';
import { tenantResolver } from './core/resolvers/tenant.resolver';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing.component').then((m) => m.LandingComponent)
  },
  {
    path: 'store/:tenantSlug',
    loadComponent: () => import('./layout/store-layout/store-layout.component').then((m) => m.StoreLayoutComponent),
    resolve: { tenant: tenantResolver },
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent)
      },
      {
        path: 'products',
        loadComponent: () => import('./pages/product-list/product-list.component').then((m) => m.ProductListComponent)
      },
      {
        path: 'products/:productId',
        loadComponent: () => import('./pages/product-detail/product-detail.component').then((m) => m.ProductDetailComponent)
      },
      {
        path: 'cart',
        loadComponent: () => import('./pages/cart/cart.component').then((m) => m.CartComponent)
      },
      {
        path: 'checkout',
        loadComponent: () => import('./pages/checkout/checkout.component').then((m) => m.CheckoutComponent)
      },
      {
        path: 'order-confirmation/:orderId',
        loadComponent: () => import('./pages/order-confirmation/order-confirmation.component').then((m) => m.OrderConfirmationComponent)
      }
    ]
  },
  {
    path: 'not-found',
    loadComponent: () => import('./layout/not-found/not-found.component').then((m) => m.NotFoundComponent)
  },
  {
    path: '**',
    loadComponent: () => import('./layout/not-found/not-found.component').then((m) => m.NotFoundComponent)
  }
];
