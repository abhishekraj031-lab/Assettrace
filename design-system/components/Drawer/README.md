# Drawer

A right-side sheet for a quick look at a row (lead, user, order) without leaving the list. Use `DrawerSection` for each titled block.

## Props
- `open`, `onClose`, `title`, `eyebrow` (ID or type above the title), `badge` (status), `description`, `footer` (buttons), `width` (default 440px), `fixed` (cover the viewport).

## Behaviour and accessibility
- `role="dialog"`, `aria-modal`, labelled by the title. Focus moves into the panel on open and returns to the trigger on close. Escape and the scrim close it.
- Footer buttons share the width equally; put the main action last.
- The drawer is a summary. Anything that needs editing or a full task list opens the full page.
