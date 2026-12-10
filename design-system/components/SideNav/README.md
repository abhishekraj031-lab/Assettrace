# SideNav

The app shell's left navigation: brand, search, grouped icon + label links, optional footer link and the signed-in user.

## Props
- `groups`: `[{ label?, items: [{ id, label, icon, count?, href? }] }]`. Group labels render as small uppercase headings (TEAM, ORGANIZATION).
- `active`: id of the current page; that link gets `aria-current="page"` and a grey fill.
- `onNavigate(id)`: intercepts clicks for client routing.
- `user`: `{ name, email | role }`; `onLogout` adds an icon button.
- `search={false}` hides the filter box (the box filters the links, it does not search data).

## Rules
- White surface on the grey canvas, 264px wide, 1px right border. No blue fill for the active item: grey fill plus semibold text, like the references.
- Every link has an icon and a text label; never icon-only on desktop.
- Counts are for work waiting on the user (leads, tasks), not totals.
