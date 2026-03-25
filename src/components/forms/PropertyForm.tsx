import type { PropertyDetails } from '../../types/naksha';
import { Input } from '../ui/Input';
import hindiTerms from '../../data/hindi_terms.json';

interface PropertyFormProps {
  data: PropertyDetails;
  onChange: (data: PropertyDetails) => void;
}

export function PropertyForm({ data, onChange }: PropertyFormProps) {
  const handleChange = (field: keyof PropertyDetails, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <Input
        id="buyer"
        label={hindiTerms.fields.buyer}
        placeholder={hindiTerms.placeholders.buyer}
        value={data.buyerName}
        onChange={(e) => handleChange('buyerName', e.target.value)}
      />

      <Input
        id="seller"
        label={hindiTerms.fields.seller}
        placeholder={hindiTerms.placeholders.seller}
        value={data.sellerName}
        onChange={(e) => handleChange('sellerName', e.target.value)}
      />

      <Input
        id="khasra"
        label={hindiTerms.fields.khasra_no}
        placeholder={hindiTerms.placeholders.khasra_no}
        value={data.khasraNo}
        onChange={(e) => handleChange('khasraNo', e.target.value)}
      />

      <Input
        id="location"
        label={hindiTerms.fields.location}
        placeholder={hindiTerms.placeholders.location}
        value={data.location}
        onChange={(e) => handleChange('location', e.target.value)}
      />
    </div>
  );
}
