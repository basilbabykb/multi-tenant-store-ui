import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ProductDetailComponent } from './product-detail.component';
import { TenantService } from '../../core/services/tenant.service';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';

describe('ProductDetailComponent', () => {
  const paramMap$ = new BehaviorSubject(convertToParamMap({ productId: 'prod-ae-1' }));

  beforeEach(async () => {
    paramMap$.next(convertToParamMap({ productId: 'prod-ae-1' }));

    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [{ provide: ActivatedRoute, useValue: { paramMap: paramMap$.asObservable() } }]
    }).compileComponents();

    const tenantService = TestBed.inject(TenantService);
    tenantService.setCurrentTenant(MOCK_TENANTS.find((tenant) => tenant.id === 'tenant-aurora')!);
  });

  it('reseeds the selected variant and UI state when navigating to a different product', () => {
    const fixture = TestBed.createComponent(ProductDetailComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    TestBed.flushEffects();

    expect(component.product()?.id).toBe('prod-ae-1');
    expect(component.selectedColor()).toBe('Silver');
    expect(component.selectedSize()).toBe('256GB');
    expect(component.selectedVariant()).toBeTruthy();

    // Simulate the user picking a non-default variant and changing tabs/quantity
    // before clicking a "You may also like" card for a different product.
    component.selectedColor.set('Silver');
    component.selectedSize.set('512GB');
    component.quantity.set(3);
    component.activeTab.set('shipping');
    fixture.detectChanges();

    paramMap$.next(convertToParamMap({ productId: 'prod-ae-2' }));
    fixture.detectChanges();
    TestBed.flushEffects();

    expect(component.product()?.id).toBe('prod-ae-2');
    expect(component.selectedColor()).toBe('Space Grey');
    expect(component.selectedSize()).toBe('512GB');
    expect(component.quantity()).toBe(1);
    expect(component.activeTab()).toBe('description');
    expect(component.selectedVariant()).toBeTruthy();
    expect(component.displayPrice()).toBe(1499);
  });
});
