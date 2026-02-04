## 2026-02-04 - Quantity Controls Accessibility
**Learning:** Quantity increment/decrement buttons often lack accessibility context and feedback. Binding `[disabled]` to min/max limits prevents invalid interactions and reduces user frustration.
**Action:** Always ensure quantity controls have `aria-label`s and use `disabled` attributes for boundary states.
