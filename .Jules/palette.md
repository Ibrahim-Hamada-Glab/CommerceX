## 2026-01-28 - Quantity Selector Accessibility
**Learning:** Custom quantity selectors with +/- buttons often lack `aria-label` and label association for the input, as well as visual/functional disabled states at limits.
**Action:** Always wrap inputs in a labelled context and ensure increment/decrement buttons have descriptive ARIA labels and reflect disabled state programmatically.
