# AI Coding Guardrails — Digital Registry Nakshabaaz

This file defines coding rules and implementation guardrails for AI coding tools such as Cursor, Windsurf, Copilot, Codex, Replit, Bolt, and Lovable.

---

## 1) Primary Instruction Priority

When generating or editing code, follow this priority order:

1. `instructions.md`
2. `ai_rules.md`
3. `src/data/hindi_terms.json`

If there is any conflict:
- `instructions.md` wins
- `ai_rules.md` is implementation guardrail
- `hindi_terms.json` is the source of Hindi labels

---

## 2) App Type

This is a **browser-only Phase 1 MVP**.

### DO NOT ADD
- backend
- database
- auth
- APIs
- fake API mocks
- server code
- Next.js
- SSR
- unnecessary package bloat

### MUST USE
- React
- TypeScript
- Tailwind CSS
- localStorage
- SVG for map rendering
- Canvas only for signature pad

---

## 3) Code Quality Rules

### ALWAYS
- write modular, readable code
- use TypeScript types properly
- keep functions small and purposeful
- avoid unnecessary abstraction
- use reusable components
- use clear naming in English

### NEVER
- dump everything into `App.tsx`
- create giant components
- hardcode repetitive values
- duplicate business logic
- use `any` unless absolutely unavoidable
- create fake placeholder APIs

---

## 4) Hindi Label Rules

### IMPORTANT
All user-facing text must be in Hindi (Devanagari).

### MUST
- use `src/data/hindi_terms.json` for labels
- prefer JSON-driven labels over hardcoded text
- only hardcode Hindi if the label is missing in JSON

### NEVER
- mix random Hindi wording across components
- invent inconsistent labels
- replace official terms without need

---

## 5) State Management Rules

Use a **single central typed state object**.

### Allowed
- `useState`
- `useReducer`
- custom hooks

### Not Allowed
- Redux
- Zustand
- MobX
- Context overuse for no reason

Keep state simple and local.

---

## 6) Storage Rules

Use `localStorage` only.

### Required Keys
- `nakshabaaz_current_draft`
- `nakshabaaz_draftsman_profile`
- `nakshabaaz_signature`
- `nakshabaaz_preferences`

### Behavior
- auto-save while typing
- restore on refresh
- keep draftsman profile persistent
- clear current draft only when "नया नक्शा" is used

---

## 7) Map Rendering Rules

### MUST USE
- SVG for the main property map

### DO NOT USE
- HTML canvas for the main map
- fabric.js unless explicitly needed later

### SVG Requirements
- printable
- scalable
- readable Hindi labels
- black border legal-document style
- boundary labels outside edges
- dimensions visible
- center content aligned

---

## 8) Geometry Rules

The plot shape should be visually proportional, not engineering-grade exact.

### Use these inputs:
- north length
- south length
- east width
- west width

### Goal
Render a clean, readable quadrilateral or trapezium-style plot shape for legal support documentation.

### Important
Do not overcomplicate geometry with GIS or surveying logic in Phase 1.

---

## 9) Area Calculation Rules

Use only this approximation:

- `avgLength = (northLen + southLen) / 2`
- `avgWidth = (eastWidth + westWidth) / 2`
- `areaSqFt = avgLength * avgWidth`
- `areaSqYard = areaSqFt / 9`

### DO NOT
- invent advanced survey formulas
- add confusing legal math
- claim exact cadastral precision

---

## 10) Print Rules

### Print Strategy
Use a dedicated **print-only A4 component**.

### Print MUST INCLUDE
- heading
- plot shape
- dimensions
- boundaries
- buyer/seller
- area
- scale
- draftsman info
- signature

### Print MUST EXCLUDE
- forms
- buttons
- editor controls
- debug info
- settings panels

### Important
The printed page should look like a practical legal-support document.

---

## 11) Signature Pad Rules

Use canvas only for the signature component.

### Requirements
- mouse support
- touch support
- clear signature action
- save base64 image to state
- save base64 image to localStorage

### Do not overbuild
No pressure simulation, no stylus complexity, no heavy drawing libraries.

---

## 12) Validation Rules

### Numeric Inputs
- allow only valid positive numeric values
- avoid NaN bugs
- support empty input during typing

### Text Inputs
- trim unnecessary whitespace
- allow Hindi and English names

### Mobile Input
- validate only basic format
- do not over-restrict

---

## 13) Responsive Rules

### Desktop
Two-column layout:
- form left
- preview right

### Mobile
Single-column:
- form top
- preview bottom

### Important
Do not break print layout while making screen responsive.

---

## 14) Styling Rules

### Desired Look
- clean
- practical
- Hindi-first
- semi-legal document feel
- minimal and trustworthy

### Avoid
- flashy gradients everywhere
- gaming-style UI
- glassmorphism overuse
- decorative clutter

---

## 15) Error Prevention Rules

### Common Bugs to Avoid
- NaN area values
- broken print layout
- clipped Hindi text in SVG
- localStorage parse crashes
- oversized shape overflow
- signature not restoring
- duplicated labels
- form state desync

### Must handle safely
- empty state
- partial input
- page refresh
- print before all fields are filled

---

## 16) File Editing Rules

When updating code:
- preserve existing structure if it is clean
- do not rewrite unrelated files unnecessarily
- prefer focused edits
- keep files maintainable

---

## 17) Goal of This MVP

This is **not** a startup backend yet.

This is a **working registry-support नक्शा tool**.

The app should feel:
- useful
- fast
- practical
- printable
- understandable for local real-world use