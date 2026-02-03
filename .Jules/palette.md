## 2024-05-21 - Quantity Selector Accessibility
**Learning:** Icon-only buttons in product quantity selectors were missing accessible names and boundary constraints.
**Action:** Ensure all `+` / `-` buttons have `aria-label` ("Increase quantity", "Decrease quantity") and bind `[disabled]` to min/max values to prevent invalid states.
