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

  it('should have accessible quantity selector', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const label = compiled.querySelector('label[for="quantity-input"]');
    const input = compiled.querySelector('input#quantity-input');
    const minusBtn = compiled.querySelector('.qty-btn.minus');
    const plusBtn = compiled.querySelector('.qty-btn.plus');

    expect(label).toBeTruthy();
    expect(input).toBeTruthy();
    expect(minusBtn?.getAttribute('aria-label')).toBe('Decrease quantity');
    expect(plusBtn?.getAttribute('aria-label')).toBe('Increase quantity');
  });

  it('should disable quantity buttons at limits', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const minusBtn = compiled.querySelector('.qty-btn.minus') as HTMLButtonElement;
    const plusBtn = compiled.querySelector('.qty-btn.plus') as HTMLButtonElement;

    // Default quantity is 1
    expect(component.quantity).toBe(1);
    fixture.detectChanges();
    expect(minusBtn.disabled).toBeTrue();
    expect(plusBtn.disabled).toBeFalse();

    // Increase to 2
    component.increaseQty();
    fixture.detectChanges();
    expect(minusBtn.disabled).toBeFalse();
    expect(plusBtn.disabled).toBeFalse();

    // Increase to max (10)
    component.quantity = 10;
    fixture.detectChanges();
    expect(minusBtn.disabled).toBeFalse();
    expect(plusBtn.disabled).toBeTrue();
  });

  it('should have accessible star rating', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const starsContainer = compiled.querySelector('.stars');
    const stars = compiled.querySelectorAll('.star');

    expect(starsContainer?.getAttribute('role')).toBe('img');
    expect(starsContainer?.getAttribute('aria-label')).toBe('Rated 4 out of 5 stars');
    stars.forEach(star => {
      expect(star.getAttribute('aria-hidden')).toBe('true');
    });
  });
});
