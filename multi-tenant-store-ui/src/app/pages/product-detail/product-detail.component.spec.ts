import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { ProductDetailComponent } from './product-detail.component';
import { TenantService } from '../../core/services/tenant.service';
import { MOCK_TENANTS } from '../../core/mock-data/tenants.mock';

describe('ProductDetailComponent', () => {
  let fixture: ComponentFixture<ProductDetailComponent>;
  let component: ProductDetailComponent;
  let paramMap$: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  beforeEach(async () => {
    paramMap$ = new BehaviorSubject(convertToParamMap({ productId: 'prod-ae-1' }));

    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: paramMap$.asObservable() }
        }
      ]
    }).compileComponents();

    const tenantService = TestBed.inject(TenantService);
    tenantService.setCurrentTenant(MOCK_TENANTS.find((tenant) => tenant.id === 'tenant-aurora')!);

    fixture = TestBed.createComponent(ProductDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    TestBed.flushEffects();
  });

  it('seeds the selection with the first color/size of the initial product', () => {
    expect(component.selectedColor()).toBe('Silver');
    expect(component.selectedSize()).toBe('256GB');
    expect(component.selectedVariant()).toBeTruthy();
  });

  it('re-seeds selection when the route reuses the component for a different product', () => {
    component.selectedColor.set('Black');
    component.selectedSize.set('256GB');
    component.quantity.set(3);
    fixture.detectChanges();
    expect(component.selectedVariant()?.id).toBe('var-ae-1-c');

    paramMap$.next(convertToParamMap({ productId: 'prod-ae-2' }));
    fixture.detectChanges();
    TestBed.flushEffects();

    expect(component.product()?.id).toBe('prod-ae-2');
    expect(component.selectedColor()).toBe('Space Grey');
    expect(component.selectedSize()).toBe('512GB');
    expect(component.quantity()).toBe(1);
    expect(component.selectedVariant()?.id).toBe('var-ae-2-a');
  });
});
