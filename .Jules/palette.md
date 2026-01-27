## 2026-01-27 - Quantity Selector & Star Rating Accessibility
**Learning:** Common interactive components like Quantity Selectors often lack label association and disabled state feedback, while visual Star Ratings can be noisy for screen readers if not properly masked with `aria-hidden` and a container label.
**Action:** Always verify `for`/`id` association on inputs and ensure helper buttons have `aria-label`s. For star ratings, use `role="img"` on the container with a summary label and hide individual stars.
