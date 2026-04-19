import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDetails } from './product-details';

describe('ProductDetails', () => {
  let component: ProductDetails;
  let fixture: ComponentFixture<ProductDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have accessible quantity controls', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const minusBtn = compiled.querySelector('.qty-btn.minus');
    const plusBtn = compiled.querySelector('.qty-btn.plus');
    const input = compiled.querySelector('.qty-input');

    expect(minusBtn?.getAttribute('aria-label')).toBe('Decrease quantity');
    expect(plusBtn?.getAttribute('aria-label')).toBe('Increase quantity');
    expect(input?.getAttribute('aria-label')).toBe('Product quantity');
  });

  it('should disable minus button when quantity is 1', () => {
    component.quantity = 1;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const minusBtn = compiled.querySelector('.qty-btn.minus') as HTMLButtonElement;
    expect(minusBtn.disabled).toBeTrue();
  });

  it('should disable plus button when quantity is max', () => {
    component.quantity = 10;
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const plusBtn = compiled.querySelector('.qty-btn.plus') as HTMLButtonElement;
    expect(plusBtn.disabled).toBeTrue();
  });
});
