## 2026-01-23 - Accessible Clickable Cards
**Learning:** Using JavaScript click handlers on non-interactive elements (divs) creates accessibility barriers. The Bootstrap 'stretched-link' pattern with an anchor tag allows for semantic, keyboard-accessible clickable cards without JavaScript.
**Action:** Refactor existing clickable cards to use `position: relative` containers with an inner `<a>` tag having the `.stretched-link` class.
