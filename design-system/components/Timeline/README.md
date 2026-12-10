# Timeline

A vertical list of events or stages joined by a line. Used for the application timeline after onboarding, lead activity in the drawer, and order or case history.

## Props
- `items`: `[{ title, time?, description?, status: 'done' | 'current' | 'upcoming' }]`.
- `compact` tightens spacing for drawers. `label` names the list for screen readers.

## Rules
- Done = green check dot and green connector; current = blue ring with a halo; upcoming = grey outline and grey text.
- State is also announced in text (visually hidden "(done)", "(in progress)"), so color is never the only cue. The current item has `aria-current="step"`.
