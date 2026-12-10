# DataTable

A sortable table for lists of records (leads, cases, users), with header row on `surface-subtle`.

## Rules
- Real `table`, `th scope="col"`, a caption (visually hidden) and `aria-sort` on sortable columns; sort controls are buttons.
- Numbers right-aligned with tabular figures; currency `$158,700` (US grouping).
- Put the identifier under the name instead of a duplicate column.
- Rows link to the record via the name cell (a real link), not a click-anywhere row only.
- Empty state: say why and what to do ("No leads match these filters. Clear filters").
