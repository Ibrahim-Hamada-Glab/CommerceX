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

  it('should not decrease quantity below 1', () => {
    component.quantity = 1;
    component.decreaseQty();
    expect(component.quantity).toBe(1);
  });

  it('should not increase quantity above 10', () => {
    component.quantity = 10;
    component.increaseQty();
    expect(component.quantity).toBe(10);
  });

  it('should disable minus button when quantity is 1', () => {
    component.quantity = 1;
    fixture.detectChanges();
    const minusBtn = fixture.nativeElement.querySelector('.qty-btn.minus');
    expect(minusBtn.disabled).toBeTrue();
  });

  it('should disable plus button when quantity is 10', () => {
    component.quantity = 10;
    fixture.detectChanges();
    const plusBtn = fixture.nativeElement.querySelector('.qty-btn.plus');
    expect(plusBtn.disabled).toBeTrue();
  });

  it('should enable both buttons when quantity is 5', () => {
    component.quantity = 5;
    fixture.detectChanges();
    const minusBtn = fixture.nativeElement.querySelector('.qty-btn.minus');
    const plusBtn = fixture.nativeElement.querySelector('.qty-btn.plus');
    expect(minusBtn.disabled).toBeFalse();
    expect(plusBtn.disabled).toBeFalse();
  });
});
