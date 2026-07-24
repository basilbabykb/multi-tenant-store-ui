# BASIL - Multi-Tenant E-Commerce Store

A modern, scalable multi-tenant e-commerce platform built with Angular 18, featuring support for multiple tenant configurations, product management, shopping cart, and Stripe payment integration.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Development Setup](#development-setup)
- [Architecture](#architecture)
- [Key Technologies](#key-technologies)
- [Development Workflow](#development-workflow)
- [Build & Deployment](#build--deployment)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)

## Overview

BASIL is a multi-tenant e-commerce platform that allows multiple merchants to operate independent storefronts through a shared application instance. The platform handles:

- **Multi-tenancy**: Support for multiple independent store configurations
- **Product Catalog**: Manage products with variants and categories
- **Shopping Cart**: Full shopping cart functionality with order management
- **Payment Processing**: Stripe integration for secure payment handling
- **Currency Support**: Multi-currency pricing and localization
- **Theming**: Customizable themes per tenant

## Project Structure

```
.
├── multi-tenant-store-ui/          # Main Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/               # Core module (services, guards, interceptors)
│   │   │   ├── layout/             # Layout components (header, footer, navigation)
│   │   │   ├── pages/              # Page-level components (home, products, checkout)
│   │   │   ├── shared/             # Shared components and utilities
│   │   │   ├── config/             # Configuration files
│   │   │   ├── models/             # TypeScript interfaces and models
│   │   │   ├── services/           # Application services (API, cart, auth)
│   │   │   ├── resolvers/          # Route resolvers
│   │   │   ├── mock-data/          # Mock data for development
│   │   │   ├── app.routes.ts       # Route definitions
│   │   │   ├── app.config.ts       # Application configuration
│   │   │   ├── stripe.config.ts    # Stripe configuration
│   │   │   └── commerce-settings.ts # E-commerce settings
│   │   ├── styles.scss             # Global styles
│   │   └── index.html              # Main HTML template
│   ├── angular.json                # Angular CLI configuration
│   ├── tailwind.config.js          # Tailwind CSS configuration
│   ├── tsconfig.json               # TypeScript configuration
│   └── package.json                # Dependencies
├── .gitignore                      # Git ignore rules
└── CLAUDE.md                       # Project development notes
```

## Quick Start

### Prerequisites

- **Node.js**: Version 18.x or higher
- **npm**: Version 9.x or higher
- **Angular CLI**: Version 18.x (installed globally or via `npm start`)

### Installation

1. Clone the repository and navigate to the project:
   ```bash
   cd multi-tenant-store-ui
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The application will be available at `http://localhost:4200/`

4. The app will automatically reload when you make changes to source files.

## Development Setup

### Environment Configuration

The project uses a configuration-based approach for tenant management. Key configuration files:

- **`src/app/config/themes.json`**: Theme definitions for different tenants
- **`src/app/stripe.config.ts`**: Stripe API key and configuration
- **`src/app/commerce-settings.ts`**: E-commerce platform settings

### Mock Data

During development, the application uses mock data for testing:

- **`src/app/mock-data/products.mock.ts`**: Sample products
- **`src/app/mock-data/categories.mock.ts`**: Product categories
- **`src/app/mock-data/tenants.mock.ts`**: Tenant configurations
- **`src/app/mock-data/currencies.mock.ts`**: Supported currencies
- **`src/app/mock-data/testimonials.mock.ts`**: Customer testimonials

### Key Environment Variables

Configure these as needed for your development environment:
- `STRIPE_PUBLISHABLE_KEY`: Your Stripe public key
- `API_BASE_URL`: Backend API endpoint (if using real backend)
- `TENANT_ID`: Current tenant identifier

## Architecture

### Component Hierarchy

The application follows Angular's modular architecture pattern:

```
App Component
├── Layout Component
│   ├── Header/Navigation
│   ├── Router Outlet (Page Components)
│   └── Footer
└── Services (Singleton)
    ├── CartService
    ├── ProductService
    ├── StripeService
    ├── TenantService
    └── OrderService
```

### Data Flow

1. **Route Resolution**: Route resolvers pre-fetch required data before component initialization
2. **Service Layer**: Central services manage state and business logic
3. **Component Communication**: RxJS observables enable reactive data binding
4. **State Management**: Services maintain application state with observable streams

### Models

Core domain models are defined in `src/app/models/`:

- **Product**: Product information, variants, and pricing
- **Category**: Product classification
- **CartItem**: Items in the shopping cart
- **Order**: Customer orders with line items
- **Tenant**: Multi-tenant configuration
- **Currency**: Currency and localization settings

## Key Technologies

| Technology | Version | Purpose |
|-----------|---------|---------|
| Angular | 18.2.0 | Frontend framework |
| TypeScript | 5.5.2 | Language |
| Tailwind CSS | 3.4.19 | Utility-first CSS styling |
| RxJS | 7.8.0 | Reactive programming |
| Stripe | 9.10.0 | Payment processing |
| Karma | 6.4.0 | Test runner |
| Jasmine | 5.2.0 | Testing framework |
| PostCSS | 8.5.19 | CSS processing |
| Angular Router | 18.2.0 | Client-side routing |
| Angular Forms | 18.2.0 | Form handling |

## Development Workflow

### Creating Components

Generate new components using Angular CLI:

```bash
ng generate component core/my-component
# or
ng g c core/my-component
```

This creates:
- Component TypeScript file (`.ts`)
- Template file (`.html`)
- Styles file (`.scss`)
- Spec file for tests (`.spec.ts`)

### Creating Services

Generate services for business logic:

```bash
ng generate service services/my-service
# or
ng g s services/my-service
```

Services should be injectable and follow the single responsibility principle.

### Routing

Routes are defined in `src/app/app.routes.ts`. Example:

```typescript
export const routes: Routes = [
  {
    path: 'products',
    component: ProductsComponent,
    resolve: { products: ProductResolver }
  },
  // ... more routes
];
```

### Styling

The project uses Tailwind CSS for styling. Avoid writing custom CSS where possible:

```html
<div class="flex items-center justify-between p-4 bg-gray-100">
  <h1 class="text-2xl font-bold">Title</h1>
</div>
```

For component-specific styles, use SCSS in `.scss` files:

```scss
.custom-component {
  @apply flex items-center gap-4;

  &:hover {
    @apply bg-gray-50;
  }
}
```

### Type Safety

Always use TypeScript interfaces for type safety:

```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  variants: ProductVariant[];
}
```

## Build & Deployment

### Development Build

```bash
npm run watch
```

Builds the project in development mode with file watching.

### Production Build

```bash
npm run build
```

Builds the project for production. Output is in `dist/multi-tenant-store-ui/`.

Build optimizations include:
- Tree-shaking unused code
- Minification and uglification
- CSS and JavaScript bundling
- Source maps for debugging

### Deployment Considerations

- Ensure all environment variables are set correctly
- Test the production build locally: `npx http-server dist/multi-tenant-store-ui/`
- Verify Stripe keys are production keys (not test keys)
- Check that all external APIs are accessible
- Configure CORS headers if needed

## Testing

### Running Unit Tests

```bash
npm test
```

Runs unit tests using Karma test runner with Jasmine framework.

### Test Structure

Test files are located alongside source files with `.spec.ts` extension:

```
src/app/services/
├── cart.service.ts
└── cart.service.spec.ts
```

### Writing Tests

Example unit test:

```typescript
describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add item to cart', () => {
    const item = { id: '1', name: 'Product', price: 10 };
    service.addItem(item);
    expect(service.getCart().length).toBe(1);
  });
});
```

### Test Coverage

Generate coverage report:

```bash
npm test -- --code-coverage
```

Coverage report is generated in `coverage/` directory.

## Troubleshooting

### Common Issues

#### Port 4200 Already in Use

If port 4200 is occupied, specify a different port:

```bash
ng serve --port 4300
```

#### Module Not Found Errors

Clear node_modules and reinstall:

```bash
rm -rf node_modules package-lock.json
npm install
```

#### TypeScript Compilation Errors

Ensure TypeScript version matches in package.json. Rebuild:

```bash
npm run watch
```

#### Stripe Integration Issues

1. Verify `STRIPE_PUBLISHABLE_KEY` is set correctly
2. Check Stripe configuration in `src/app/stripe.config.ts`
3. Ensure Stripe's JavaScript library is loaded in `index.html`
4. Check browser console for Stripe error messages

#### Styling Issues with Tailwind

1. Ensure Tailwind config includes all template paths
2. Run build to generate Tailwind CSS
3. Clear browser cache
4. Check for CSS conflicts

### Getting Help

- **Angular Documentation**: https://angular.dev/
- **Tailwind CSS Docs**: https://tailwindcss.com/docs
- **Stripe Documentation**: https://stripe.com/docs
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/

## Contributing

When working on this project:

1. Keep components small and focused
2. Use TypeScript strict mode
3. Write unit tests for services and complex logic
4. Use descriptive branch names for features/fixes
5. Follow Angular style guide conventions
6. Use Tailwind utilities for styling
7. Keep mock data synchronized with models

## License

[Specify your license here]

---

**Last Updated**: 2026-07-24  
**Angular Version**: 18.2.0  
**Node Version**: 18.x or higher
