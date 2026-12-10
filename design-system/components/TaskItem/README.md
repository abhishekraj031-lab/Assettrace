# TaskItem

One task in a lead's checklist: number, title, status, assignee, due date, and its actions when expanded.

## Rules
- The header is a button with `aria-expanded`; assignee and due date are separate labelled buttons (24px+ targets), never bare pencil icons.
- `current` marks the next task to do: `primary` edge plus a "Next up" badge, and it opens by default.
- Locked tasks say why in the body ("Unlocks after Record creditor response").
- Show "Unassigned" and "No due date", not "NA". Overdue shows text and icon in `warning-text`.
- Completing a task shows a Toast with Undo; Not applicable asks for a short reason.
