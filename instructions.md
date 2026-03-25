Project Name: Digital Nakshabaaz 
Core Objective: A browser-based tool for "Nakshebaaz" and "Deed Writers" to generate property maps.
Language Requirement: ALL user-facing text (Labels, Buttons, Form Fields, and the generated Map) must be in Hindi (Devanagari). The code and logic remain in English.

🛠️ 1. Technical Strategy
Framework: React.js + Tailwind CSS.
Canvas Engine: HTML5 Canvas or fabric.js for dynamic drawing.
State Management: React useState (All data stays in the browser).
Print Logic: react-to-print for A4 PDF generation.

🚀 2. Implementation Milestones
Milestone 1: The Hindi "Kanooni" Form (Input Panel)
The left panel must contain these exact Hindi fields:
Property Details (सम्पत्ति का विवरण):
क्रेता का नाम (Buyer Name)
विक्रेता का नाम (Seller Name)
खसरा/प्लॉट संख्या (Khasra/Plot No)
ग्राम/वार्ड/मोहल्ला (Village/Ward/Mohalla)
Dimensions (नाप - फुट में):
उत्तर की लंबाई, दक्षिण की लंबाई, पूर्व की चौड़ाई, पश्चिम की चौड़ाई.
Boundaries (चौहद्दी):
उत्तर में कौन है?, दक्षिण में कौन है?, पूर्व में कौन है?, पश्चिम में कौन है?.
Calculations: Auto-calculate कुल क्षेत्रफल (वर्ग फुट/वर्ग गज) as the user types.
Milestone 2: Dynamic Naksha (Output Preview)
The right panel displays a live A4 preview:
The Shape: A black-bordered box that changes dimensions based on the inputs.
Labeling:
Show "क्रेता: [Name]" inside the box.
Show "विक्रेता: [Name]" below it.
Place neighbor names (Chauhaddi) outside the respective edges.
Icons: A professional North Arrow (उत्तर दिशा) icon in the top right.
Scale: A footer text saying: "पैमाना: 1 इंच = [X] फुट" (Calculated dynamically).
Milestone 3: Local Settings & Print
Draftsman Profile (नक्शेबाज़ का विवरण): A settings gear icon to save नाम, मोबाइल नंबर, and लाइसेंस नंबर in localStorage. This should auto-appear at the bottom of every map.
Signature Pad: A box labeled हस्ताक्षर नक्शेबाज़ for touch/mouse signing.
Print Action: A primary button नक्शा प्रिंट करें that generates a clean A4 PDF.

✍️ 3. Key Hindi Terminology for the AI
Use these exact words for the final PDF output:
Heading: "नक्शा नजरी (प्रस्तावित सम्पत्ति)"
Area: "कुल क्षेत्रफल"
Road: "रास्ता / सड़क"
Direction: "उत्तर", "दक्षिण", "पूर्व", "पश्चिम"

