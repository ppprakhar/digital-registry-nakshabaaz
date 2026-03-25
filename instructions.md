# Digital Registry Nakshabaaz — Project Specification

## 1) Project Name
**Digital Registry Nakshabaaz**

---

## 2) Core Objective
Build a **browser-only property registry map generator** for **Nakshebaaz** and **Deed Writers**.

The app should allow a user to:
- enter property details
- enter dimensions and boundaries
- auto-calculate area
- generate a clean printable **A4 Hindi property map ("नक्शा नजरी")**
- save draftsman settings locally
- sign digitally
- print the final map

This is a **client-side only MVP**.

---

## 3) Important Product Rules

### MUST HAVE
- All **user-facing text** must be in **Hindi (Devanagari)**.
- Code, file names, variables, functions, and logic should remain in **English**.
- The app must work **without backend / database / login / API**.
- All data should remain in the **browser only**.
- Use **localStorage** for persistence.
- The app should be usable by:
  - deed writers
  - local map makers
  - registry support staff
  - property documentation helpers

### MUST NOT
- No backend
- No database
- No auth
- No cloud sync
- No API calls
- No GIS integrations
- No Google Maps dependency in Phase 1
- No heavy admin panel
- No multi-user architecture

---

## 4) Technical Strategy

### Phase 1 Stack (Current MVP)
This project should be built as a **client-side React application** using **Vite** as the development/build tool.

### Required Stack
- **React.js** → UI library
- **Vite** → frontend dev/build tool
- **TypeScript** → type safety and maintainability
- **Tailwind CSS** → styling
- **React useState / useReducer** → local state management
- **localStorage** → browser persistence
- **react-to-print** → A4 print functionality

### Important Clarification
- **React** is the frontend library
- **Vite** is the tool used to run/build the React app
- Both are used together in Phase 1

### Framework Decision
- **Do NOT use Next.js in Phase 1**
- Keep this MVP lightweight and browser-only
- If the product succeeds, the future full platform may be rebuilt or expanded using **Next.js**

### Rendering Strategy
- Use **SVG** for the property map rendering
- Use **Canvas only for Signature Pad**

### Why SVG
- better print quality
- better label placement
- easier scaling
- cleaner A4 output
- better for Hindi text

---

## 5) App Layout

### Desktop Layout
Two-column layout:
- **Left Panel** = Input Form
- **Right Panel** = Live A4 Preview

### Mobile Layout
Single-column:
- Form on top
- Preview below

---

## 6) Core Functional Modules

### Module A — Property Form
### Module B — Area Calculations
### Module C — SVG Naksha Preview
### Module D — Draftsman Settings
### Module E — Signature Pad
### Module F — Print / PDF

---

## 7) Input Form Requirements

## Section 1 — सम्पत्ति का विवरण
Fields:
- क्रेता का नाम
- विक्रेता का नाम
- खसरा/प्लॉट संख्या
- ग्राम/वार्ड/मोहल्ला

## Section 2 — नाप (फुट में)
Fields:
- उत्तर की लंबाई
- दक्षिण की लंबाई
- पूर्व की चौड़ाई
- पश्चिम की चौड़ाई

## Section 3 — चौहद्दी (पड़ोसी)
Fields:
- उत्तर में कौन है?
- दक्षिण में कौन है?
- पूर्व में कौन है?
- पश्चिम में कौन है?

## Section 4 — नक्शेबाज़ का विवरण
Fields:
- नाम
- मोबाइल नंबर
- लाइसेंस नंबर

These settings must be saved to localStorage and auto-loaded.

---

## 8) Area Calculation Rules

### Formula
Use the following approximation:

- `avgLength = (northLen + southLen) / 2`
- `avgWidth = (eastWidth + westWidth) / 2`
- `areaSqFt = avgLength * avgWidth`
- `areaSqYard = areaSqFt / 9`

### Display
Show:
- कुल क्षेत्रफल (वर्ग फुट)
- कुल क्षेत्रफल (वर्ग गज)

### Important
This is an **approximate registry-support area calculation**, not a legal survey-grade exact area engine.

---

## 9) SVG Map Preview Requirements

The right panel must show a **live A4 preview**.

### Required Elements
- Heading:
  - **नक्शा नजरी (प्रस्तावित सम्पत्ति)**

### Property Shape
- Draw a black-bordered polygon or quadrilateral
- Shape should visually adjust based on entered dimensions
- Keep proportions readable and printable

### Inside the Plot
Show:
- क्रेता: [Name]
- विक्रेता: [Name]
- खसरा/प्लॉट संख्या
- ग्राम/वार्ड/मोहल्ला (optional if space allows)

### Outside the Plot
Show:
- boundary labels (north/south/east/west)
- dimension values on corresponding edges

### Direction Marker
- Show a professional **North Arrow**
- Label:
  - उत्तर दिशा

### Footer
Show:
- कुल क्षेत्रफल
- पैमाना
- नक्शेबाज़ details
- signature section

---

## 10) Scale Rules

The app should automatically calculate a **visual print scale** to fit the property shape inside the A4 preview.

### Output Format
Display in footer:
- `पैमाना: 1 इंच = X फुट`

### Important
This is a **display scale**, not a certified engineering scale.

---

## 11) Signature Pad Requirements

Add a box labeled:

- **हस्ताक्षर नक्शेबाज़**

### Requirements
- mouse + touch drawing
- clear button
- save signature to app state
- save signature to localStorage
- show signature in print preview

Use Canvas for this component only.

---

## 12) Print Requirements

### Main Action Button
- **नक्शा प्रिंट करें**

### Print Behavior
Use `react-to-print`.

### Print Output Must Include
- heading
- property shape
- dimensions
- boundaries
- buyer/seller info
- area
- scale
- draftsman info
- signature

### Print Output Must Exclude
- editing UI
- form controls
- settings panels
- unnecessary buttons

### Print Format
- A4 Portrait
- clean margins
- professional legal-document style

---

## 13) Local Storage Rules

Store the following keys:

- `nakshabaaz_current_draft`
- `nakshabaaz_draftsman_profile`
- `nakshabaaz_signature`
- `nakshabaaz_preferences`

### Behavior
- auto-save draft while typing
- restore draft on refresh
- keep draftsman profile persistent
- "नया नक्शा" should clear only current draft, not draftsman profile

---

## 14) State Model

Use a single central typed state object.

### Suggested Shape

```ts
type NakshaData = {
  property: {
    buyerName: string;
    sellerName: string;
    khasraNo: string;
    location: string;
  };

  dimensions: {
    northLen: number | "";
    southLen: number | "";
    eastWidth: number | "";
    westWidth: number | "";
  };

  boundaries: {
    north: string;
    south: string;
    east: string;
    west: string;
  };

  draftsman: {
    name: string;
    mobile: string;
    license: string;
  };

  signature: string;
};

## 15) Future Architecture Note

This Phase 1 MVP is intentionally browser-only and lightweight.

If the product succeeds, future phases may include:
- user login
- saved maps
- cloud sync
- dashboard
- analytics
- revenue reports
- subscription plans
- export history
- broker/deed writer accounts
- admin panel

At that stage, the system may be migrated to or rebuilt with:
- **Next.js**
- **PostgreSQL / Supabase**
- **Auth**
- **Server-side APIs**
- **Role-based dashboards**

### Important
The Phase 1 code should still be written cleanly and modularly so that future migration is easier.