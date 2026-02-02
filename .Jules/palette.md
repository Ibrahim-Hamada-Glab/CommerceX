## 2026-02-02 - Quantity Selector Accessibility
**Learning:** Common quantity inputs (minus/input/plus) lack accessibility. Binding `[disabled]` to min/max limits on the buttons provides immediate, accessible feedback.
**Action:** Always add `aria-label` to icon-only buttons and ensure interactive states (like disabled) are programmatically bound.
