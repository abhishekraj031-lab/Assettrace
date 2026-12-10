# AssetTrace

The design system for AssetTrace, the judgment acquisition and recovery platform. It covers the creditor onboarding flow and the internal app used by Super Admins, Lead Specialists and Case Owners. Desktop web only. Modelled on shadcn/ui (semantic tokens, small composable components) and built to WCAG 2.1 AA.

## Principles

1. **Show what's next.** Every screen answers "where is this case and what do I do now?" before anything else: lifecycle in the header, the next task opened, locked steps that say why.
2. **One name for one thing.** The same words in onboarding, the admin app and emails: "Sell to AssetTrace" and "Contingency" (never Direct Judgment / Cash Buyout); "judgment" (never judgement); "Creditor" for the judgment holder, "Debtor" for who owes.
3. **Status is derived, never typed.** Lead and case status come from task progress and use StatusBadge everywhere.
4. **Accessible by default.** Contrast, focus, labels and keyboard support are built into the components, not added later.
5. **Calm, precise, trustworthy.** Legal-finance software: neutral surfaces, one brand blue, color only where it carries meaning.

## Voice and content

- Plain, direct, sentence case: "Mark complete", "Record creditor response", "Tell us about your judgment".
- Say what happens next and when: "A specialist will review your case within 24–48 hours."
- Errors say how to fix it: "Enter a valid email address, like name@company.com".
- Toasts are past tense and specific: "Due date set to Apr 22". Offer Undo instead of "Are you sure?" for reversible actions.
- Empty values read "Not provided" or "Unassigned", never "NA".
- Money is US formatted with tabular figures: `$158,700`. Dates `Apr 22, 2026`; times `9:30 AM`.

## Color

Bright blue is the brand (`brand` #2577e4) and is used for the logo, illustrations and the focus `ring`. Interactive elements use `primary` (#1d6ad6), a step darker, so white text on buttons passes 4.5:1 (brand blue alone is 4.3:1).

- Look: neutral white and grey, like the reference UIs (Untitled UI, Mercury, Deel). Greys carry no blue tint; blue appears only on actions, links, focus and the logo.
- Surfaces: `background`, `surface-subtle` (app canvas, table headers), `card`, `muted`.
- Text: `foreground` for content, `muted-foreground` for secondary text. Never use lighter greys for text.
- Borders: `border` for card outlines and dividers; `border-strong` for outline buttons and the nav search (their label identifies them); `input` (3.2:1) for form fields a user must find.
- Badges are pills with a dot, a soft fill and a light border in the same hue.
- Status pairs: `*-soft` fill with `*-text` text for info, success, warning, danger, violet and teal; all pairs pass 4.5:1 in light and dark. Warning uses dark amber text (`warning-text`), never orange on white.
- Light and dark themes share token names; dark values are tuned for the same contrast.

## Lead status colors

New = info blue, Outreach in progress = warning amber, Acquisition in progress = violet, Acquired = success green, Recovery in progress = info blue, Recovered = teal, Disqualified = danger red (final; disqualified leads cannot be reopened). Every badge has a dot and a text label.

## Typography

Inter (Google Fonts, weights 400/500/600) for everything; JetBrains Mono only for case numbers in dense tables. Scale: `display` 30, `h1` 24, `h2` 20, `h3` 16, `body-lg` 16, `body` 14, `label` 14/500, `caption` 12 (the smallest size allowed), `kpi` 28. Use `font-variant-numeric: tabular-nums` for amounts and counts.

## Spacing, radius, elevation

4px grid: `space-1` 4 through `space-16` 64. Cards pad `space-6`; fields stack `space-4` apart; page sections `space-8`. Radius: `radius-md` 6 for controls, `radius-lg` 8 for nav items, task items and icon tiles, `radius-xl` 12 for cards, tables, drawers and dialogs, `radius-full` for avatars and badges. Elevation: `shadow-sm` cards, `shadow-md` popovers, `shadow-lg` dialogs and toasts. Control heights: `control-sm` 32, `control-md` 40, `control-lg` 44.

## Accessibility checklist (WCAG 2.1 AA)

- Text 4.5:1, large text and UI parts 3:1, in both themes (checked for every token pair listed in token notes).
- Visible focus on every interactive element: 2px `ring` outline, 2px offset.
- Every input has a visible label; errors are linked with `aria-describedby` and announced.
- Icon-only buttons have `aria-label`; targets at least 24px (`hit-min`).
- No information only on hover (disqualification reason is an Alert, not a tooltip) and none by color alone.
- Dialogs trap focus, close on Escape and return focus; toasts are announced and can be paused and dismissed.
- Respect `prefers-reduced-motion`.

## Iconography

Lucide-style 24px stroke icons, 2px stroke, `currentColor`. 16px in buttons and badges, 20px standalone. The `Icon` component ships the subset used here; production uses `lucide-react`.

## Layout

Desktop only, designed at 1440px, minimum 1280px. App shell: `SideNav` (264px, white, grouped icon + label links, search, user at the bottom), content on `surface-subtle` with 32 to 40px gutters. Lists: KPI `StatCard`s with icon tiles, `Tabs` with counts, then a table card (title, search, filter, primary action; checkbox column; ID links; dot badges; row kebab; Previous / numbers / Next). Clicking a row opens a `Drawer` with sections and a `Timeline`; the full page is one click further. Lead detail: main column (lifecycle, tabs, tasks) plus a 360px right panel of Cards. Onboarding progress: `OnboardingChecklist` with a timeline card and a Questions card beside it.

## Using this system

Components live in `components/bundle.js` as `window.AssetTrace` and expect React 18; styles in `components/bundle.css` (prefix `at-`) read the tokens as CSS variables. In the production React app, rebuild these as shadcn/ui components with the same token names mapped into Tailwind (`bg-primary`, `text-muted-foreground`, etc.).
