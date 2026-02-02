import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ProductDetails } from './product-details';
import { FormsModule } from '@angular/forms';

describe('ProductDetails', () => {
  let component: ProductDetails;
  let fixture: ComponentFixture<ProductDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetails, FormsModule]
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
    const minusBtn = fixture.debugElement.query(By.css('.qty-btn.minus'));
    const plusBtn = fixture.debugElement.query(By.css('.qty-btn.plus'));
    const input = fixture.debugElement.query(By.css('.qty-input'));

    // Check ARIA labels
    expect(minusBtn.attributes['aria-label']).toBe('Decrease quantity');
    expect(plusBtn.attributes['aria-label']).toBe('Increase quantity');
    expect(input.attributes['aria-label']).toBe('Quantity');
    expect(input.attributes['id']).toBe('quantity-input');

    // Check Label association
    const label = fixture.debugElement.query(By.css('label[for="quantity-input"]'));
    expect(label).toBeTruthy();
    expect(label.nativeElement.textContent).toContain('Quantity');

    // Check disabled state logic
    // Initial quantity is 1
    expect(component.quantity).toBe(1);
    fixture.detectChanges();
    expect(minusBtn.nativeElement.disabled).toBeTrue();
    expect(plusBtn.nativeElement.disabled).toBeFalse();

    // Increase quantity to 5
    component.quantity = 5;
    fixture.detectChanges();
    expect(minusBtn.nativeElement.disabled).toBeFalse();
    expect(plusBtn.nativeElement.disabled).toBeFalse();

    // Increase quantity to 10 (max)
    component.quantity = 10;
    fixture.detectChanges();
    expect(minusBtn.nativeElement.disabled).toBeFalse();
    expect(plusBtn.nativeElement.disabled).toBeTrue();
  });
});
