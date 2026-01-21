# Palette's Journal

This journal records critical UX and accessibility learnings.

## 2026-01-21 - Custom Dropdown Accessibility
**Learning:** Custom dropdowns (`div` triggers) require explicit focus management. When an option is selected and the menu closes (removing the focused element), focus is lost to the body unless programmatically returned to the trigger.
**Action:** Always use `@ViewChild` to reference the trigger and call `.focus()` after selection closes the menu.
