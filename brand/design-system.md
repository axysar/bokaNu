# Design system — bokaNu

Nine sections. Values live in `tokens.json`. This doc explains meaning and checks.  
Art direction follows the existing pine/mist product and Branding Prompt §16 (organic, intentional, premium via rationing).

## 1. Art direction (checkable)

1. Mist canvas + soft grain is always present; pure flat white full-bleed pages fail the check.  
2. Pine appears as identity/action; amber only for caution; if amber is on a primary CTA, it fails.  
3. Display type (Fraunces) is used for titles/wordmark; Figtree for UI — swapping jobs fails.  
4. One loud thing per screen (hero line, or ceremony “It’s on the board.”, or the booking form).  
5. Availability chip (“Clear today” / “N today”) is visible on asset cards — removing it fails product legibility.

## 2. Colour

See `tokens.json` → `color.semantic` for every value, meaning, misuse, and contrast estimates.  
Proportion: neutrals ~75%, pine ~20%, amber few %, danger rare.  
**Measured note (estimate):** ink `#0f1a17` on mist `#eef3f0` ≫ AA; muted `#3d4f48` on mist ~AA. Re-measure in CI before claiming certification.

## 3. Alpha / emphasis ladder

| Step | Opacity | Use |
|---|---|---|
| solid | 1 | Text, controls |
| surface | 0.88 | Cards |
| whisper | ≤0.35 | Grain / washes |

Readable floor for UI chrome: **0.88**. Decorative layers may go lower; text may not.

## 4. Type

| Face | Job |
|---|---|
| Fraunces | Display / wordmark / ceremony |
| Figtree | Body / UI |

Scale: display 3.5rem → micro 0.75rem (`tokens.json`).  
Product floor: **0.75rem** for intentional micro labels; do not introduce 10px chrome.  
Most important line floor: **≥1.5rem** (ceremony / home headline).

## 5. Shape

Three radii only: `sm` 0.5rem, `md` 0.75rem, `lg` 1rem.  
- **Read:** `lg` cards and panels.  
- **Act:** `md` inputs and buttons.  
- **Chip:** `sm` status/type pills.  
Do not invent a fourth radius. Prefer ratio-like scaling via these steps over one-off px.

## 6. Depth and lighting

Elevations: flat mist → glass card + hairline + soft shadow → solid card → pine panel.  
One soft shadow definition. Light: upper pine + amber washes (see `globals.css` body). Grain overlay soft-light ~0.35.

## 7. Motion

| Token | Purpose |
|---|---|
| fast 200ms | Control transitions |
| calm 350ms | Main enter |
| rise 0.7s | Staggered cards |
| drift 18s | Hero wash (decorative) |

**Ceremony (rare):** booking confirmed panel (`animate-rise`).  
**Reduced motion:** disable; never convey conflicts by motion alone.

## 8. Imagery and data visualisation

- No stock “people laughing at laptops.”  
- Asset marks are letter tiles, not emoji icons.  
- Stats: simple proportion bars by `AssetType`; no 3D charts, no invented series.  
- Density: board lists and calendar chips; uncertainty = words (Clear / N today), not heatmaps.  
- **Never:** fake dashboards, purple tech gradients, glassmorphism-by-default, confetti on save.

## 9. Signature element

**Availability chip + pine “Nu”.**  
Chip behaviour: encodes today’s board truth. Nu behaviour: marks immediacy/action in the wordmark.

| Code | Where | Promise |
|---|---|---|
| Clear today / N today | Asset cards | Glanceable honesty |
| Pine Nu | Nav + hero | This is bokaNu, now |
| Soft grain mist | Global chrome | Calm office, not SaaS purple |
| “It’s on the board.” | Success only | Ceremony earned by a real write |

## Icons

Current set = single-letter `Asset.icon` in rounded tiles (`AssetMark`).  
Construction: display font, semibold, type-coloured soft fill, rounded-xl.  
If a stroke icon set is added later: one weight, round caps, arc-biased; max one filled shape with meaning — until then do not fake a set.
