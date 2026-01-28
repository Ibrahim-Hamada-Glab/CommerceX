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
    const quantityInput = fixture.nativeElement.querySelector('#quantity-input');
    const label = fixture.nativeElement.querySelector('label[for="quantity-input"]');
    const minusBtn = fixture.nativeElement.querySelector('.qty-btn.minus');
    const plusBtn = fixture.nativeElement.querySelector('.qty-btn.plus');

    expect(quantityInput).toBeTruthy();
    expect(label).toBeTruthy();
    expect(minusBtn.getAttribute('aria-label')).toBe('Decrease quantity');
    expect(plusBtn.getAttribute('aria-label')).toBe('Increase quantity');
  });

  it('should disable quantity buttons at limits', async () => {
    component.quantity = 1;
    fixture.detectChanges();
    await fixture.whenStable();

    const minusBtn = fixture.nativeElement.querySelector('.qty-btn.minus');
    expect(minusBtn.disabled).toBeTrue();

    component.quantity = 10;
    fixture.detectChanges();
    await fixture.whenStable();

    const plusBtn = fixture.nativeElement.querySelector('.qty-btn.plus');
    expect(plusBtn.disabled).toBeTrue();
  });

  it('should have accessible star rating', () => {
    const starsContainer = fixture.nativeElement.querySelector('.stars');
    const starSpans = fixture.nativeElement.querySelectorAll('.star');

    expect(starsContainer.getAttribute('role')).toBe('img');
    expect(starsContainer.getAttribute('aria-label')).toContain('Rated 4 out of 5 stars');

    starSpans.forEach((span: HTMLElement) => {
        expect(span.getAttribute('aria-hidden')).toBe('true');
    });
  });
});
