import { useRef, useCallback } from "react";
import { useReactToPrint } from "react-to-print";
import PropertyForm from "./components/forms/PropertyForm";
import NakshaPreview from "./components/map/NakshaPreview";
import SignaturePad from "./components/SignaturePad";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useNakshaCalculations } from "./hooks/useNakshaCalculations";
import { defaultNakshaData } from "./data/defaultData";
import type { NakshaData } from "./types/naksha";
import hindiTerms from "./data/hindi_terms.json";

const DRAFT_KEY = "nakshabaaz_current_draft";
const PROFILE_KEY = "nakshabaaz_draftsman_profile";
const SIGNATURE_KEY = "nakshabaaz_signature";

export default function App() {
  const t = hindiTerms;
  const [data, setData] = useLocalStorage<NakshaData>(DRAFT_KEY, defaultNakshaData);
  const [signature, setSignature] = useLocalStorage<string>(SIGNATURE_KEY, "");
  const printRef = useRef<HTMLDivElement>(null);

  const calculations = useNakshaCalculations(data.dimensions);

  const handleDataChange = useCallback(
    (updated: NakshaData) => {
      const draftsman = updated.draftsman;
      try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(draftsman));
      } catch {}
      setData(updated);
    },
    [setData]
  );

  const handleSignatureChange = useCallback(
    (sig: string) => {
      setSignature(sig);
    },
    [setSignature]
  );

  const handleClearDraft = () => {
    const savedProfile = data.draftsman;
    setData({ ...defaultNakshaData, draftsman: savedProfile });
    setSignature("");
  };

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: "नक्शा नजरी",
  });

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-900 text-white px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-bold">{t.app_title}</h1>
        <div className="flex gap-2">
          <button
            onClick={handleClearDraft}
            className="text-sm bg-blue-700 hover:bg-blue-600 px-3 py-1.5 rounded"
          >
            {t.buttons.clear}
          </button>
          <button
            onClick={() => handlePrint()}
            className="text-sm bg-green-600 hover:bg-green-500 px-3 py-1.5 rounded font-semibold"
          >
            {t.buttons.print}
          </button>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-4 p-4">
        <aside className="lg:w-96 bg-white rounded-lg shadow p-4 overflow-y-auto">
          <PropertyForm data={data} onChange={handleDataChange} />
          <div className="mt-6">
            <SignaturePad value={signature} onChange={handleSignatureChange} />
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded text-sm text-blue-800">
            {calculations.areaSqFt > 0 && (
              <>
                <p className="font-semibold">{t.headings.area_details}</p>
                <p>{calculations.areaSqFt.toFixed(2)} {t.map_labels.sq_ft}</p>
                <p>{calculations.areaSqYard.toFixed(2)} {t.map_labels.sq_yard}</p>
              </>
            )}
          </div>
        </aside>

        <main className="flex-1 flex justify-center">
          <NakshaPreview
            ref={printRef}
            data={data}
            calculations={calculations}
            signatureImage={signature}
          />
        </main>
      </div>
    </div>
  );
}
