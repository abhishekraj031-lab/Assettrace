# StatusBadge

The one way to show lead, case and task status: a dot plus a fixed label, so status never relies on color alone.

## Lead lifecycle (list, header, filters all use these)
| `status` | Label | Tone |
|---|---|---|
| `new` | New | info |
| `outreach` | Outreach in progress | warning |
| `acquisition` | Acquisition in progress | violet |
| `acquired` | Acquired | success |
| `recovery` | Recovery in progress | info |
| `recovered` | Recovered | teal |
| `disqualified` | Disqualified (final, cannot be reopened) | danger |

## Task and case
`not-started`, `in-progress`, `completed`, `not-applicable`, `overdue`, `locked`, `under-review`.

## Rules
- Status is derived from task progress by the system, never set by hand.
- Labels are fixed; pass `label` only for a translated string.
