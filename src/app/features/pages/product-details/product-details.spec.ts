import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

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

  it('should disable decrease button when quantity is 1', () => {
    component.quantity = 1;
    fixture.detectChanges();
    const btn = fixture.debugElement.query(By.css('.qty-btn.minus'));
    expect(btn.nativeElement.disabled).toBeTrue();
  });

  it('should disable increase button when quantity is 10', () => {
    component.quantity = 10;
    fixture.detectChanges();
    const btn = fixture.debugElement.query(By.css('.qty-btn.plus'));
    expect(btn.nativeElement.disabled).toBeTrue();
  });
});
