# Contracts & states library

Derived from `src/components/*` and page behaviours. Props/variants listed for agents.

## Button

**File:** `src/components/Button.tsx`

| Prop | Values |
|---|---|
| `variant` | `primary` \| `secondary` \| `danger` \| `ghost` |
| `type` | `button` \| `submit` \| … |
| native button attrs | `disabled`, `onClick`, `className`, … |

| State | Treatment |
|---|---|
| default | variant styles |
| hover | darker pine / ring / red |
| focus-visible | global 2+4px pine focus ring |
| disabled | opacity 50%, cursor not-allowed |
| loading | page sets label “Saving…” + disabled (no built-in spinner prop) |

## EmptyState

| Prop | Role |
|---|---|
| `title`, `body` | Real copy |
| `actionHref`, `actionLabel` | Optional CTA |

## LoadingBlock

Skeleton pulses (3 bars). `label` for `aria-label` / sr-only. States: loading only.

## InlineAlert

| `tone` | Use |
|---|---|
| `caution` | Overlaps, soft warnings |
| `danger` | Hard errors |
| `info` | Soft pine info |

## TypeFilter

| Prop | Values |
|---|---|
| `value` | `all` \| AssetType |
| `onChange` | callback |
| `size` | `sm` \| `md` |

States: selected (pine-800 fill) / unselected (white/70 + ring).

## AssetMark

| Prop | Values |
|---|---|
| `asset` | `Asset` |
| `size` | `sm` \| `md` \| `lg` |

Renders `asset.icon` letter; aria-hidden.

## AppShell banner

| State | Copy |
|---|---|
| shared | Shared board — everyone on this server sees the same bookings. |
| local | syncError or Local-only mode — start the app server to share across devices. |
| not ready | render nothing |

## Domain states (every data surface)

| State | Home | Book | Bookings | Calendar | Stats |
|---|---|---|---|---|---|
| empty | filter empty / clear day copy | aside clear day | Quiet board | week empty line | zeros / em dash most-booked |
| loading | LoadingBlock / Checking… | Saving… / Loading the day | LoadingBlock | LoadingBlock | LoadingBlock |
| partial | — | conflicts list while drafting | — | some slots filled | — |
| error | — | InlineAlert | cancel error line | — | — |
| offline/local | via banner | via banner | source footer | via banner | source subline |
| unauthorised | n/a (no auth) | n/a | n/a | n/a | n/a |
| not found | — | unknown asset panel | — | — | — |
| success | — | “It’s on the board.” | row removed after cancel | — | — |

## Form fields (BookClient)

Shared class: bordered mist field, focus pine ring.  
Required: name, date (min=today), time, duration. Optional: notes.

## Responsive

| Breakpoint | Changes |
|---|---|
| `&lt; md` | Hamburger nav; bookings stack; hero type scales down |
| `sm+` | Value prop 3-col; asset grid 2-col |
| `lg+` | Asset grid 3-col; book form + aside 2-col; stats 4-col |

Never changes: pine action, honesty banners, conflict naming.

## Accessibility

- Skip link to `#main`.  
- Focus-visible ring (`--color-focus`).  
- `prefers-reduced-motion` respected globally.  
- TypeFilter `role="tablist"`; alerts `role="alert"`; loading `aria-live="polite"`.  
- Touch: aim 44px; calendar “+ Book” hit area is dense — known gap (`tokens.json` touch note).

## Notifications

None shipped. Triggers deferred — see `later.md` and reach surfaces.
