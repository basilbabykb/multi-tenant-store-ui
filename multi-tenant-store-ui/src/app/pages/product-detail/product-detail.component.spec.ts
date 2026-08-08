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
      providers: [{ provide: ActivatedRoute, useValue: { paramMap: paramMap$.asObservable() } }]
    }).compileComponents();

    const tenant = MOCK_TENANTS.find((t) => t.id === 'tenant-aurora')!;
    TestBed.inject(TenantService).setCurrentTenant(tenant);
  });

  it('resets the selected color, size, quantity and tab when the route reuses the component for a different product', async () => {
    const fixture = TestBed.createComponent(ProductDetailComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.selectedColor()).toBe('Silver');
    expect(component.selectedSize()).toBe('256GB');

    component.selectedColor.set('Black');
    component.selectedSize.set('256GB');
    component.quantity.set(3);
    component.activeTab.set('shipping');
    fixture.detectChanges();
    await fixture.whenStable();

    paramMap$.next(convertToParamMap({ productId: 'prod-ae-2' }));
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.product()?.id).toBe('prod-ae-2');
    expect(component.selectedColor()).toBe('Space Grey');
    expect(component.selectedSize()).toBe('512GB');
    expect(component.quantity()).toBe(1);
    expect(component.activeTab()).toBe('description');
    expect(component.selectedVariant()).toBeTruthy();
  });
});
