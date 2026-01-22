## 2026-01-22 - Accessible Custom Dropdown Pattern
**Learning:** Custom dropdowns often lack keyboard support and screen reader context when built with `div`s.
**Action:** Use a `button` trigger with `aria-haspopup="listbox"`, `aria-expanded`, and a `ul` with `role="listbox"`. Implement `keydown` handlers for Enter, Space, Arrow keys, and Escape to manage focus and selection. Ensure `aria-activedescendant` or focus management is used for options.
