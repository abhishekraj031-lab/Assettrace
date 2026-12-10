# AssetTrace

Redesign of the AssetTrace product: a design system and a coded, clickable prototype.

## Clickable prototype

Onboarding flow (desktop web): https://abhishekraj031-lab.github.io/assettrace/prototype/

Screens (hash routes): `#landing` `#check` `#signup` `#verify` `#about` `#judgment` `#payment` `#review` `#done`.
Use the "Prototype · jump to" menu at the bottom right to move between screens, and Reset to clear saved data.
Any 6-digit code except 000000 passes email verification.

## Folders

- `prototype/` — the onboarding prototype. `index.html` is self-contained (React 18 from cdnjs, design-system CSS and JS inlined). `app.js`, `page.css` and `tokens.css` are the readable sources it is built from; `img/` holds the illustrations and logo.
- `design-system/` — tokens (`tokens.json`, light and dark), brand book (`README.md`), and 29 React components in `components/bundle.js` (`window.AssetTrace`, CSS class prefix `at-`), with a preview and README per component. Built on shadcn/ui conventions, WCAG 2.1 AA.

## Run locally

Open `prototype/index.html` in a browser, or serve the repo root with any static server, for example `npx serve .`.

## Roadmap

1. Setup (Next.js + shadcn/ui, role switcher) · 2. Onboarding (this prototype) · 3. Lead list · 4. Lead detail · 5. Role flows (Super Admin, Lead Specialist, Case Owner) · 6. User management · 7. Accessibility and polish.
