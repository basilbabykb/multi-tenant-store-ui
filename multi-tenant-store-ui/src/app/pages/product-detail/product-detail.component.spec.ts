import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ProductDetailComponent } from './product-detail.component';
import { ProductService } from '../../core/services/product.service';
import { TenantService } from '../../core/services/tenant.service';
import { Product } from '../../core/models/product.model';
import { Tenant } from '../../core/models/tenant.model';

const TENANT: Tenant = {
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

function buildProduct(id: string, categoryId: string, color: string, size: string): Product {
  return {
    id,
    tenantId: TENANT.id,
    categoryId,
    title: `Product ${id}`,
    description: '',
    imageUrl: '',
    price: 20,
    compareAtPrice: null,
    inStock: true,
    variants: [
      {
        id: `${id}-variant`,
        sku: `${id}-sku`,
        color,
        size,
        priceOverride: 99,
        inStock: true
      }
    ]
  };
}

const PRODUCT_A = buildProduct('a', 'cat-1', 'Red', 'S');
const PRODUCT_B = buildProduct('b', 'cat-1', 'Blue', 'L');

describe('ProductDetailComponent', () => {
  let paramMap$: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  beforeEach(async () => {
    paramMap$ = new BehaviorSubject(convertToParamMap({ productId: PRODUCT_A.id }));

    const productServiceStub = {
      getProduct: (_tenantId: string, productId: string) => (productId === PRODUCT_A.id ? PRODUCT_A : PRODUCT_B),
      getCategories: () => [],
      getProducts: () => []
    };

    const tenantServiceStub = {
      currentTenant: () => TENANT
    };

    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [
        { provide: ActivatedRoute, useValue: { paramMap: paramMap$ } },
        { provide: ProductService, useValue: productServiceStub },
        { provide: TenantService, useValue: tenantServiceStub }
      ]
    }).compileComponents();
  });

  it('resets the selected color and size when navigating to a product with disjoint variants', () => {
    const fixture = TestBed.createComponent(ProductDetailComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.selectedColor()).toBe('Red');
    expect(component.selectedSize()).toBe('S');
    expect(component.selectedVariant()?.id).toBe(PRODUCT_A.variants[0].id);

    paramMap$.next(convertToParamMap({ productId: PRODUCT_B.id }));
    fixture.detectChanges();

    expect(component.selectedColor()).toBe('Blue');
    expect(component.selectedSize()).toBe('L');
    expect(component.selectedVariant()?.id).toBe(PRODUCT_B.variants[0].id);
  });
});
