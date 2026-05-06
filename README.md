# Waymate UI

Shared UI component library for the Waymate application — **reusable primitives only**.

App-specific composite components (navbars, ride cards, OfferRideForm, etc.) live in the main app repo at `apps/web/src/components/`.

---

## What belongs here

A component belongs in `@waymate/ui` if it is **truly reusable**: generic, contains no Waymate-specific i18n keys, routes, or domain types, and could be used in a different project without modification.

A component belongs in `apps/web/src/components/` if it is **app-specific**: references Waymate routes (`"offer-ride"`, `"my-rides"`, …), hardcoded domain types (`OfferRideCar`, role tabs, …), or is not consumed by any other project.

---

## Exported components

### Primitives

`Button` · `Avatar` · `Card` · `Input` · `Modal` · `DatePicker` · `FieldLabel` · `SectionHeader` · `RatingStars` · `Divider` · `TextLink` · `IconButton`

### Controls

`SegmentedControl` · `NavButton` · `PopularRouteChip`

### Navigation

`AuthNavbar`

### Composites

`LoginBox` · `RegisterBox` · `AdminProfileDropdown` · `ProfileDropdown` · `FormSectionCard` · `CarCard` · `ProfileHeroCard` · `RateDriverModal` · `RatePassengerCard` · `RatingSummaryCard` · `RatingCard` · `SearchBox` · `StatCard` · `FeatureCard` · `ChatHeader` · `MessageBubble` · `MessageComposer` · `ConversationListItem` · `ConversationSidebar` · `ConversationActionsDropdown`

### Icons

All 23 icons: `CalendarIcon` · `CarIcon` · `ChevronDownIcon` · `CircleIcon` · `ClockIcon` · `CoinsIcon` · `GoogleIcon` · `ListIcon` · `LockIcon` · `LogOutIcon` · `MailIcon` · `MapPinIcon` · `MessageCircleIcon` · `MoonIcon` · `PenIcon` · `PlusIcon` · `SearchIcon` · `SendIcon` · `SettingsIcon` · `StarIcon` · `SunIcon` · `UserIcon` · `VerticalLineIcon`

---

## Tech Stack

- React 19
- TypeScript
- Vite (library mode)
- Storybook

---

## Getting Started

```bash
bun install       # install dependencies
bun run dev       # Vite dev server
bun run storybook # Storybook at http://localhost:6006
bun run build     # build to dist/
```

---

## Build Output

```
dist/
├── index.js       # ESM bundle
├── index.cjs      # CJS bundle
├── index.d.ts     # TypeScript declarations
└── index.css      # design tokens + component styles
```

---

## Usage in Waymate (Local Development)

The library is published to the GitLab Package Registry and consumed via `bun add @waymate/ui@latest`. No manual `bun link` step is needed.

```tsx
import { Button, Avatar, Modal } from "@waymate/ui";
```

---

## Notes

- React is a peer dependency — do not bundle it.
- `LanguageSwitcher` is an internal component used by `AuthNavbar`; it is not exported.
- This repository is independent from the main Waymate Turborepo.

---

## Author

xbartel
