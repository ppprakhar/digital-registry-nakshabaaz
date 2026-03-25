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
    map/NorthArrow.tsx         # SVG north arrow component
    map/PlotShape.tsx          # SVG plot polygon
    SignaturePad.tsx           # Canvas-based signature pad (mouse + touch)
  data/
    defaultData.ts             # Default NakshaData state
    hindi_terms.json           # All Hindi UI strings (source of truth)
  hooks/
    useLocalStorage.ts         # Generic localStorage hook
    useNakshaCalculations.ts   # Area calculations (sq ft / sq yard)
  types/
    naksha.ts                  # TypeScript types (NakshaData, Dimensions, etc.)
```

## localStorage Keys

- `nakshabaaz_current_draft` — current form data (auto-saved)
- `nakshabaaz_draftsman_profile` — draftsman info (persistent across clears)
- `nakshabaaz_signature` — signature canvas data URL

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
