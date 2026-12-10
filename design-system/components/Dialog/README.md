# Dialog

A modal for a focused decision or short form: recovery option, disqualify, assign.

## Rules
- `role="dialog"` (or `alertdialog` for destructive confirmations), `aria-modal`, labelled by its title and described by its description.
- Focus moves into the dialog on open, is trapped inside, Escape closes, and focus returns to the trigger.
- Title is the question or action ("Disqualify this lead?"); the primary button repeats the verb.
- Destructive dialogs state the consequence in the description and use the `destructive` button.
- Max width 480px (forms up to 560px); scrim `overlay`, radius `radius-xl`, `shadow-lg`.
