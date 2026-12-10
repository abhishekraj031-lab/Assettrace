# OnboardingChecklist

The "you're nearly there" card: a progress ring and numbered steps, each with a Done badge or a Start button. Also exports `ProgressRing` on its own.

## Props
- `title`, `description`.
- `steps`: `[{ title, description?, status: 'done' | 'current' | 'todo', action?: { label, onClick, disabled? }, meta?, doneLabel? }]`.

## Rules
- Exactly one `current` step: filled blue number, light grey row, primary button. Done steps get a green check and a "Done" badge; later steps get an outlined number and an outline button (or a meta line like "Available after review" when they can't start yet).
- The ring is a `progressbar` with "2 of 5 steps complete" as its label; the visible count repeats it in text.
- Order steps by what unblocks the case first, not by what is easiest.
