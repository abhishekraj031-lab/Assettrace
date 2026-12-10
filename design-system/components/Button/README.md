# Button

Triggers an action; one **primary** button per view, for the thing the screen is for.

## Variants
| Variant | Use |
|---|---|
| `primary` | The main action: Continue, Submit case, Assign. Token `primary` (white text 5.1:1). |
| `secondary` | Supporting action next to primary: Save draft. |
| `outline` | Neutral actions in task cards: Mark complete, Not applicable, Add note. Border uses `input` (3:1). |
| `ghost` | Low-emphasis: Cancel in dialogs, toolbar icons. |
| `destructive` | Irreversible actions: Disqualify lead, Delete. Always confirmed in a Dialog. |
| `destructive-outline` | The decision button that opens a destructive dialog (Disqualify) when shown next to Accept. |
| `link` | Inline text actions: Resend code, Change email. |

Sizes `sm` (32px, table and task actions), `md` (40px default), `lg` (44px, onboarding primary).

## Rules
- Verb first, sentence case: "Mark complete", not "Mark Complete".
- `iconOnly` buttons must have `aria-label`; the component warns if it is missing.
- `loading` disables the button and sets `aria-busy`; keep the label ("Submitting").
- Never rely on disabled alone to explain a block: pair it with hint text saying why (for example "Complete Contact creditor first").
- Focus: 2px `ring` outline with 2px offset, visible on keyboard focus only.
