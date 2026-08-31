import { useRef, useState, useCallback, useMemo } from "react";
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

export default function App() {
  const t = hindiTerms;
  const [rawStoredData, setData] = useLocalStorage<NakshaData>(DRAFT_KEY, defaultNakshaData);
  const [clearKey, setClearKey] = useState(0);
  const printRef = useRef<HTMLDivElement>(null);

  // Migration helper to safely merge older draft formats from localStorage
  const data: NakshaData = useMemo(() => {
    return {
      header: { ...defaultNakshaData.header, ...rawStoredData?.header },
      property: { ...defaultNakshaData.property, ...rawStoredData?.property },
      dimensions: { ...defaultNakshaData.dimensions, ...rawStoredData?.dimensions },
      boundaries: { ...defaultNakshaData.boundaries, ...rawStoredData?.boundaries },
      draftsman: { ...defaultNakshaData.draftsman, ...rawStoredData?.draftsman },
      witnesses: { ...defaultNakshaData.witnesses, ...rawStoredData?.witnesses },
      options: { ...defaultNakshaData.options, ...rawStoredData?.options },
      signature: rawStoredData?.signature || "",
    };
  }, [rawStoredData]);

  const calculations = useNakshaCalculations(data.dimensions);

  const handleDataChange = useCallback(
    (updated: NakshaData) => {
      setData(updated);
    },
    [setData]
  );

  const handleSignatureChange = useCallback(
    (sig: string) => {
      setData((prev) => ({ ...prev, signature: sig }));
    },
    [setData]
  );

  const handleClearDraft = () => {
    const savedDraftsman = data.draftsman;
    setData({ ...defaultNakshaData, draftsman: savedDraftsman });
    setClearKey((k) => k + 1);
  };

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: t.headings.preview,
  });

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <header className="bg-blue-900 text-white px-4 py-3 flex items-center justify-between shadow">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-bold tracking-wide">{t.app_title}</h1>
          <span className="bg-blue-800 text-blue-200 text-xs px-2 py-0.5 rounded border border-blue-700">
            मानचित्र नजरी जनरेटर
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleClearDraft}
            className="text-sm bg-blue-800 hover:bg-blue-700 px-3 py-1.5 rounded transition"
          >
            {t.buttons.clear}
          </button>
          <button
            onClick={() => handlePrint()}
            className="text-sm bg-green-600 hover:bg-green-500 text-white px-4 py-1.5 rounded font-semibold transition shadow-sm"
          >
            {t.buttons.print}
          </button>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-4 p-4 max-w-7xl mx-auto">
        <aside className="lg:w-[420px] bg-white rounded-lg shadow p-4 overflow-y-auto max-h-[calc(100vh-80px)]">
          <PropertyForm data={data} onChange={handleDataChange} />
          <div className="mt-6">
            <SignaturePad
              key={clearKey}
              value={data.signature}
              onChange={handleSignatureChange}
            />
          </div>
          {calculations.areaSqFt > 0 && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-100 rounded text-sm text-blue-900">
              <p className="font-bold border-b border-blue-200 pb-1 mb-1.5">{t.headings.area_details}</p>
              <div className="space-y-0.5 text-xs">
                <p className="font-semibold text-blue-950">
                  {calculations.areaSqFt.toFixed(2)} {t.map_labels.sq_ft}
                </p>
                <p>
                  (यानि {calculations.areaSqMeter.toFixed(2)} {t.map_labels.sq_meter})
                </p>
                <p className="text-gray-600">
                  {calculations.areaSqYard.toFixed(2)} {t.map_labels.sq_yard}
                </p>
              </div>
            </div>
          )}
        </aside>

        <main className="flex-1 flex justify-center items-start overflow-x-auto p-2">
          <NakshaPreview
            ref={printRef}
            data={data}
            calculations={calculations}
          />
        </main>
      </div>
    </div>
  );
}

