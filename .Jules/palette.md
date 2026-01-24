## 2026-01-24 - Accessible Clickable Cards
**Learning:** To make entire cards clickable while maintaining accessibility and avoiding nested interactive elements, use a semantic `<a>` tag with `routerLink` (or `href`) and Bootstrap's `.stretched-link` class inside a `position: relative` container.
**Action:** Replace `(click)` handlers on `div`s with this pattern for all card-like components.
