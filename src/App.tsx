import type { NakshaData } from './types/naksha';
import { defaultNakshaData } from './data/defaultData';
import hindiTerms from './data/hindi_terms.json';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Card } from './components/ui/Card';
import { PropertyForm } from './components/forms/PropertyForm';
import { DimensionsForm } from './components/forms/DimensionsForm';
import { BoundariesForm } from './components/forms/BoundariesForm';
import { DraftsmanSettings } from './components/forms/DraftsmanSettings';
import { NakshaPreview } from './components/map/NakshaPreview';

function App() {
  const [nakshaData, setNakshaData] = useLocalStorage<NakshaData>(
    'nakshabaaz_current_draft',
    defaultNakshaData
  );

  const updateProperty = (property: typeof nakshaData.property) => {
    setNakshaData({ ...nakshaData, property });
  };

  const updateDimensions = (dimensions: typeof nakshaData.dimensions) => {
    setNakshaData({ ...nakshaData, dimensions });
  };

  const updateBoundaries = (boundaries: typeof nakshaData.boundaries) => {
    setNakshaData({ ...nakshaData, boundaries });
  };

  const updateDraftsman = (draftsman: typeof nakshaData.draftsman) => {
    setNakshaData({ ...nakshaData, draftsman });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 hindi-text text-center">
            {hindiTerms.app_title}
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <Card title={hindiTerms.headings.property_details}>
              <PropertyForm data={nakshaData.property} onChange={updateProperty} />
            </Card>

            <Card title={hindiTerms.headings.dimensions}>
              <DimensionsForm data={nakshaData.dimensions} onChange={updateDimensions} />
            </Card>

            <Card title={hindiTerms.headings.boundaries}>
              <BoundariesForm data={nakshaData.boundaries} onChange={updateBoundaries} />
            </Card>

            <Card title={hindiTerms.headings.draftsman_info}>
              <DraftsmanSettings data={nakshaData.draftsman} onChange={updateDraftsman} />
            </Card>
          </div>

          <div className="lg:sticky lg:top-6 lg:self-start">
            <Card title={hindiTerms.headings.preview}>
              <NakshaPreview data={nakshaData} />
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
