import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ProductDetailComponent } from './product-detail.component';
import { ProductService } from '../../core/services/product.service';
import { TenantService } from '../../core/services/tenant.service';
import { Product } from '../../core/models/product.model';
import { Tenant } from '../../core/models/tenant.model';

describe('ProductDetailComponent', () => {
  const tenant: Tenant = {
    id: 'tenant-1',
    slug: 'demo',
    name: 'Demo Store',
    tagline: '',
    logoInitials: 'DS',
    themeId: 'default',
    currency: { code: 'USD', locale: 'en-US', digitsInfo: '1.2-2' },
    address: '',
    phone: '',
    email: '',
    isActive: true
  };

  const productA: Product = {
    id: 'product-a',
    tenantId: tenant.id,
    categoryId: 'cat-1',
    title: 'Product A',
    description: 'Product A description',
    imageUrl: '',
    price: 10,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'a-red-m', sku: 'A-RED-M', color: 'Red', size: 'M', priceOverride: null, inStock: true }]
  };

  // No overlap with productA's color/size, so a stale selection can't accidentally match.
  const productB: Product = {
    id: 'product-b',
    tenantId: tenant.id,
    categoryId: 'cat-1',
    title: 'Product B',
    description: 'Product B description',
    imageUrl: '',
    price: 20,
    compareAtPrice: null,
    inStock: true,
    variants: [{ id: 'b-blue-l', sku: 'B-BLUE-L', color: 'Blue', size: 'L', priceOverride: null, inStock: true }]
  };

  let paramMap$: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  beforeEach(async () => {
    paramMap$ = new BehaviorSubject(convertToParamMap({ productId: productA.id }));

    const productServiceStub: Partial<ProductService> = {
      getProduct: (_tenantId: string, productId: string) => (productId === productA.id ? productA : productB),
      getCategories: () => [],
      getProducts: () => []
    };

    const tenantServiceStub: Partial<TenantService> = {
      currentTenant: signal<Tenant | null>(tenant)
    };

    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [
        { provide: ActivatedRoute, useValue: { paramMap: paramMap$.asObservable() } },
        { provide: ProductService, useValue: productServiceStub },
        { provide: TenantService, useValue: tenantServiceStub }
      ]
    }).compileComponents();
  });

  it('resets the selected variant when the route navigates from one product to another', () => {
    const fixture = TestBed.createComponent(ProductDetailComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.selectedColor()).toBe('Red');
    expect(component.selectedSize()).toBe('M');
    expect(component.selectedVariant()?.id).toBe('a-red-m');

    paramMap$.next(convertToParamMap({ productId: productB.id }));
    fixture.detectChanges();

    expect(component.selectedColor()).toBe('Blue');
    expect(component.selectedSize()).toBe('L');
    expect(component.selectedVariant()?.id).toBe('b-blue-l');
  });
});
