# digital-registry-nakshabaaz

DIGITAL REGISTRY NAKSHABAAZ

## Tech Clarification

This Phase 1 MVP uses:
- **React** as the frontend UI library
- **Vite** as the development/build tool

This project does **not** use Next.js in Phase 1.
If the product succeeds, a future full platform may use Next.js for:
- auth
- dashboard
- analytics
- exports
- cloud data
- multi-user accounts


project-root/
│
├── package.json
├── vite.config.ts
├── tailwind.config.js
│
├── instructions.md
│   ├── Project Objective
│   ├── Technical Stack
│   ├── Architecture Rules
│   ├── Data Model
│   ├── UI Requirements
│   ├── Map Rendering Rules
│   ├── Print Rules
│   ├── Local Storage Rules
│   ├── Milestones
│   ├── AI Build Rules
│   └── What NOT to do
│
├── ai_rules.md
│   ├── AI coding rules
│   ├── code style guardrails
│   ├── SVG/print safety
│   ├── Hindi rendering safety
│   └── what AI must not do
│
└── src/
    ├── App.tsx
    ├── main.tsx
    └── data/
        |── defaultData.ts
        │   └── initial app state
        │
        |── hindi_terms.json
            ├── app_title
            ├── headings
            ├── fields
            ├── placeholders
            ├── labels
            ├── map_labels
            ├── settings
            ├── messages
            ├── buttons
            ├── validation
            └── disclaimers  
    └── hooks/
        ├── useLocalStorage.ts
        ├── useNakshaCalculations.ts
    └── utils/
        ├── calculations.ts
        ├── geometry.ts
        ├── scale.ts
        ├── print.ts
    └── types/
        ├── naksha.ts  
            ├── NakshaData
            ├── DraftsmanProfile
            ├── Dimensions
            ├── Boundaries
            └── CalculatedValues        
    └── components/
        |── forms/
            ├── ├── PropertyForm.tsx
            ├── DimensionsForm.tsx
            ├── BoundariesForm.tsx
            ├── DraftsmanSettings.tsx
        |── map/
            ├── NakshaPreview.tsx
            ├── PlotShape.tsx
            ├── BoundaryLabels.tsx
            ├── NorthArrow.tsx
            ├── ScaleFooter.tsx
            ├── SignaturePad.tsx
        └── ui/
            ├── Input.tsx
            ├── Label.tsx
            ├── Button.tsx
            ├── Card.tsx   