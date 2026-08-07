import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ActivatedRoute, convertToParamMap, ParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ProductDetailComponent } from './product-detail.component';
import { TenantService } from '../../core/services/tenant.service';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';

describe('ProductDetailComponent', () => {
  let paramMap$: BehaviorSubject<ParamMap>;

  function setup(initialProductId: string): void {
    paramMap$ = new BehaviorSubject<ParamMap>(convertToParamMap({ productId: initialProductId }));

    TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: paramMap$ } }
      ]
    });

    const tenantService = TestBed.inject(TenantService);
    tenantService.setCurrentTenant(MOCK_TENANTS.find((tenant) => tenant.id === 'tenant-aurora')!);
  }

  it('resets the variant selection reactively when navigating to a product with different options', () => {
    // prod-ae-1 offers Silver/256GB as its first variant; prod-ae-2 only offers Space Grey/512GB.
    setup('prod-ae-1');
    const fixture = TestBed.createComponent(ProductDetailComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.selectedColor()).toBe('Silver');
    expect(component.selectedSize()).toBe('256GB');
    expect(component.selectedVariant()).toBeDefined();

    paramMap$.next(convertToParamMap({ productId: 'prod-ae-2' }));
    fixture.detectChanges();

    expect(component.selectedColor()).toBe('Space Grey');
    expect(component.selectedSize()).toBe('512GB');
    expect(component.selectedVariant()).toBeDefined();

    component.addToCart();
    expect(component.justAdded()).toBe(true);
  });
});
