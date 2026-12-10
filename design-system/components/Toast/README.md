# Toast

A brief, non-blocking confirmation of something the user just did, bottom-right of the screen.

## Rules
- Success and info use `role="status"` (polite); errors use `role="alert"`.
- Offer **Undo** for reversible actions (Mark complete, Assign) instead of a confirmation dialog.
- Stay at least 6 seconds, pause on hover and focus, and always have a dismiss button (WCAG 2.2.1).
- Past tense, specific: "Due date set to Apr 22", not "Success!".
