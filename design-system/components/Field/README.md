# Field

A labelled text input (or textarea with `multiline`) with hint, error, prefix and suffix, wired for screen readers.

## Anatomy
Label (required `*` or "(optional)") → control → hint **or** error. The error replaces the hint and is linked with `aria-describedby`; the control gets `aria-invalid`.

## Rules
- Always a visible label; never use placeholder as the label. Placeholders show a format example ("e.g. 2023-CV-1234") in `muted-foreground`.
- Mark the minority: if most fields are required, mark optional ones, and vice versa.
- Validate on blur, not on every keystroke. Error text says how to fix it.
- Use the right `type`, `inputMode` and `autoComplete` (name, email, tel, new-password, one-time-code) for WCAG 1.3.5.
- Prefix/suffix for units: `$`, `%`, country code.
- Height `control-md` (40px); border `input` token (3.1:1).
