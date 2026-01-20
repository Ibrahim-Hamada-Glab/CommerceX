## 2026-01-20 - Accessible Clickable Cards
**Learning:** Nesting interactive elements (buttons) inside clickable containers (divs with click handlers) creates accessibility barriers and often results in redundant event handlers.
**Action:** Use the "stretched-link" pattern with a single semantic anchor tag inside a `position: relative` container. This makes the entire card clickable while maintaining accessibility, focus management, and clean semantic HTML.
