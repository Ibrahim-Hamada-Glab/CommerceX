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

  it('should have accessible quantity selector buttons', () => {
    const minusBtn = fixture.debugElement.query(By.css('.qty-btn.minus'));
    const plusBtn = fixture.debugElement.query(By.css('.qty-btn.plus'));

    expect(minusBtn.attributes['aria-label']).toBe('Decrease quantity');
    expect(plusBtn.attributes['aria-label']).toBe('Increase quantity');
  });

  it('should disable minus button when quantity is 1', () => {
    component.quantity = 1;
    fixture.detectChanges();
    const minusBtn = fixture.debugElement.query(By.css('.qty-btn.minus'));
    expect(minusBtn.properties['disabled']).toBeTrue();
  });

  it('should disable plus button when quantity is 10', () => {
    component.quantity = 10;
    fixture.detectChanges();
    const plusBtn = fixture.debugElement.query(By.css('.qty-btn.plus'));
    expect(plusBtn.properties['disabled']).toBeTrue();
  });

  it('should associate label with input', () => {
    const labels = fixture.debugElement.queryAll(By.css('label'));
    const quantityLabel = labels.find(l => l.nativeElement.textContent.trim() === 'Quantity');
    const input = fixture.debugElement.query(By.css('.qty-input'));

    expect(quantityLabel?.attributes['for']).toBe('quantity-input');
    expect(input.attributes['id']).toBe('quantity-input');
  });
});
