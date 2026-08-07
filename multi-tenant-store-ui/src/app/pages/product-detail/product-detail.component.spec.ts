import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ProductDetailComponent } from './product-detail.component';
import { TenantService } from '../../core/services/tenant.service';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';

describe('ProductDetailComponent', () => {
  let paramMap$: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  beforeEach(async () => {
    paramMap$ = new BehaviorSubject(convertToParamMap({ productId: 'prod-ae-1' }));

    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [{ provide: ActivatedRoute, useValue: { paramMap: paramMap$ } }]
    }).compileComponents();

    const tenantService = TestBed.inject(TenantService);
    tenantService.setCurrentTenant(MOCK_TENANTS.find((tenant) => tenant.id === 'tenant-aurora')!);
  });

  it('resets the selected color/size to the new product when navigating between products on a reused instance', () => {
    const fixture = TestBed.createComponent(ProductDetailComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.selectedColor()).toBe('Silver');
    expect(component.selectedSize()).toBe('256GB');
    expect(component.selectedVariant()).toBeTruthy();

    // Simulate Angular reusing the same component instance for the products/:productId route.
    paramMap$.next(convertToParamMap({ productId: 'prod-ae-2' }));
    fixture.detectChanges();

    expect(component.selectedColor()).toBe('Space Grey');
    expect(component.selectedSize()).toBe('512GB');
    expect(component.selectedVariant()).toBeTruthy();
    expect(component.displayPrice()).toBe(1499);
  });
});
