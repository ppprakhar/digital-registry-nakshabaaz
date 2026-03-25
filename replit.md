# Digital Registry Nakshabaaz

A browser-only property registry map generator for Nakshebaaz (map makers) and Deed Writers. Generates printable A4 Hindi property maps ("नक्शा नजरी").

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (build tool, dev server on port 5000)
- **Tailwind CSS** (utility styling)
- **react-to-print** (A4 print functionality)
- **localStorage** (browser persistence, no backend)

## Project Layout

```
src/
  App.tsx                      # Root component, state management, print trigger
  main.tsx                     # Entry point
  index.css                    # Tailwind + Google Fonts import
  components/
    forms/PropertyForm.tsx     # All input sections (property, dimensions, boundaries, draftsman)
    map/NakshaPreview.tsx      # SVG-based A4 live preview (forwardRef for printing)
    map/NorthArrow.tsx         # SVG north arrow component (label prop from hindi_terms)
    SignaturePad.tsx           # Canvas-based signature pad (mouse + touch)
  data/
    defaultData.ts             # Default NakshaData state
    hindi_terms.json           # All Hindi UI strings (source of truth for ALL user-facing text)
  hooks/
    useLocalStorage.ts         # Generic localStorage hook
    useNakshaCalculations.ts   # Area calculations (sq ft / sq yard)
  types/
    naksha.ts                  # TypeScript types (NakshaData, Dimensions, HindiTerms, etc.)
  utils/
    transliterate.ts           # Phonetic English→Devanagari transliteration for preview panel
```

## State Architecture

- Single central typed state object `NakshaData` (see `src/types/naksha.ts`)
- `signature: string` lives inside `NakshaData` — stored in `nakshabaaz_current_draft`
- `draftsman` profile persists across "नया नक्शा" clears (saved in-state, preserved on clear)
- `SignaturePad` remounts via `key={clearKey}` prop when draft is cleared, ensuring canvas resets

## localStorage Keys

- `nakshabaaz_current_draft` — full NakshaData including signature (auto-saved on every change)

## SVG Map Geometry

- Plot is a centered trapezoid/quadrilateral:
  - `tl = (cx - nwPx/2, y0)`, `tr = (cx + nwPx/2, y0)` — north edge centered
  - `bl = (cx - swPx/2, y0 + whPx)`, `br = (cx + swPx/2, y0 + ehPx)` — south edge centered
- Midpoints: `midLeft.x = avg(tl.x, bl.x)`, `midRight.x = avg(tr.x, br.x)`
- Direction labels (उत्तर/दक्षिण/पूर्व/पश्चिम) positioned relative to actual polygon edges
- Empty state (no data): dashed placeholder rectangle shown
- Scale display: only rendered when at least one dimension is > 0

## Area Formula

```
avgLength = (northLen + southLen) / 2
avgWidth  = (eastWidth + westWidth) / 2
areaSqFt  = avgLength * avgWidth
areaSqYard = areaSqFt / 9
```

## Running

```bash
npm run dev   # Starts on 0.0.0.0:5000
npm run build # Builds to dist/
```

## Deployment

Configured as a **static site** deployment — `npm run build` outputs to `dist/`.

## Important Rules

- All user-facing text must be in Hindi (Devanagari), sourced from `src/data/hindi_terms.json`
- No backend, no API calls, no cloud sync
- SVG for map rendering, Canvas only for signature pad
- Phase 1 MVP — intentionally client-side only
- `PlotShape.tsx` was deleted (was dead code, never imported)
