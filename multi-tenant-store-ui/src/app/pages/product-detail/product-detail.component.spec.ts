import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
  });

  it('resets the selected variant when navigating to a different product on a reused instance', () => {
    const fixture = TestBed.createComponent(ProductDetailComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();
    TestBed.flushEffects();

    expect(component.selectedColor()).toBe('Silver');
    expect(component.selectedVariant()).toBeTruthy();

    paramMap$.next(convertToParamMap({ productId: 'prod-ae-2' }));
    fixture.detectChanges();
    TestBed.flushEffects();
    fixture.detectChanges();

    expect(component.product()?.id).toBe('prod-ae-2');
    expect(component.selectedColor()).toBe('Space Grey');
    expect(component.selectedVariant()).toBeTruthy();

    const addToCartButton = (fixture.nativeElement as HTMLElement).querySelector('button.flex-1') as HTMLButtonElement;
    expect(addToCartButton.disabled).toBe(false);
  });
});
