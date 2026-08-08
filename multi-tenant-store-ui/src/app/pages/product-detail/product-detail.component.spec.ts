import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, ParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ProductDetailComponent } from './product-detail.component';
import { TenantService } from '../../core/services/tenant.service';

describe('ProductDetailComponent', () => {
  let paramMap$: BehaviorSubject<ParamMap>;

  function createComponent(productId: string) {
    paramMap$ = new BehaviorSubject(convertToParamMap({ productId }));

    TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [{ provide: ActivatedRoute, useValue: { paramMap: paramMap$ } }]
    });

    const tenantService = TestBed.inject(TenantService);
    const tenant = tenantService.getAllTenants().find((candidate) => candidate.id === 'tenant-aurora');
    tenantService.setCurrentTenant(tenant!);

    const fixture = TestBed.createComponent(ProductDetailComponent);
    fixture.detectChanges();
    return fixture;
  }

  it('resets the variant selection and quantity when the route navigates to another product', () => {
    const fixture = createComponent('prod-ae-1');
    const component = fixture.componentInstance;

    expect(component.selectedColor()).toBe('Silver');
    component.selectedColor.set('Black');
    component.selectedSize.set('256GB');
    component.quantity.set(3);

    paramMap$.next(convertToParamMap({ productId: 'prod-ae-2' }));
    fixture.detectChanges();

    expect(component.product()?.id).toBe('prod-ae-2');
    expect(component.selectedColor()).toBe('Space Grey');
    expect(component.selectedSize()).toBe('512GB');
    expect(component.quantity()).toBe(1);
    expect(component.selectedVariant()).toBeTruthy();
  });

  it('keeps addToCart working against the freshly selected variant after navigation', () => {
    const fixture = createComponent('prod-ae-1');
    const component = fixture.componentInstance;

    paramMap$.next(convertToParamMap({ productId: 'prod-ae-2' }));
    fixture.detectChanges();

    component.addToCart();

    expect(component.justAdded()).toBe(true);
  });
});
