import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Cart } from './cart';
import { provideRouter } from '@angular/router';

describe('Cart', () => {
  let component: Cart;
  let fixture: ComponentFixture<Cart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cart],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(Cart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have correct aria-labels for quantity buttons', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    // We need to target the specific buttons. The structure is .quantity-selector > button, span, button.
    const firstItem = compiled.querySelector('.cart-item');
    if (!firstItem) fail('No cart item found');

    const decreaseBtn = firstItem?.querySelectorAll('.qty-btn')[0];
    const increaseBtn = firstItem?.querySelectorAll('.qty-btn')[1];

    expect(decreaseBtn?.getAttribute('aria-label')).toContain('Decrease quantity for Premium Wireless Headphones');
    expect(increaseBtn?.getAttribute('aria-label')).toContain('Increase quantity for Premium Wireless Headphones');
  });

  it('should disable decrease button when quantity is 1', () => {
    // Set first item quantity to 1
    component.cartItems[0].quantity = 1;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const decreaseBtn = compiled.querySelector('.cart-item .quantity-selector .qty-btn:first-child') as HTMLButtonElement;

    expect(decreaseBtn.disabled).toBeTrue();
  });

  it('should disable increase button when quantity is MAX_QUANTITY', () => {
    // Set first item quantity to 10
    component.cartItems[0].quantity = 10;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    // The increase button is the 3rd child (index 2) or the second .qty-btn
    const increaseButtons = compiled.querySelectorAll('.cart-item .quantity-selector .qty-btn');
    const increaseBtn = increaseButtons[1] as HTMLButtonElement;

    expect(increaseBtn.disabled).toBeTrue();
  });

  it('should not disable buttons when quantity is in middle range', () => {
     component.cartItems[0].quantity = 5;
     fixture.detectChanges();

     const compiled = fixture.nativeElement as HTMLElement;
     const buttons = compiled.querySelectorAll('.cart-item .quantity-selector .qty-btn');
     const decreaseBtn = buttons[0] as HTMLButtonElement;
     const increaseBtn = buttons[1] as HTMLButtonElement;

     expect(decreaseBtn.disabled).toBeFalse();
     expect(increaseBtn.disabled).toBeFalse();
  });
});
