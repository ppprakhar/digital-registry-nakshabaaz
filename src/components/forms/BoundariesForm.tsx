import type { Boundaries } from '../../types/naksha';
import { Input } from '../ui/Input';
import hindiTerms from '../../data/hindi_terms.json';

interface BoundariesFormProps {
  data: Boundaries;
  onChange: (data: Boundaries) => void;
}

export function BoundariesForm({ data, onChange }: BoundariesFormProps) {
  const handleChange = (field: keyof Boundaries, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <Input
        id="north_boundary"
        label={hindiTerms.fields.north_boundary}
        placeholder={hindiTerms.placeholders.north_boundary}
        value={data.north}
        onChange={(e) => handleChange('north', e.target.value)}
      />

      <Input
        id="south_boundary"
        label={hindiTerms.fields.south_boundary}
        placeholder={hindiTerms.placeholders.south_boundary}
        value={data.south}
        onChange={(e) => handleChange('south', e.target.value)}
      />

      <Input
        id="east_boundary"
        label={hindiTerms.fields.east_boundary}
        placeholder={hindiTerms.placeholders.east_boundary}
        value={data.east}
        onChange={(e) => handleChange('east', e.target.value)}
      />

      <Input
        id="west_boundary"
        label={hindiTerms.fields.west_boundary}
        placeholder={hindiTerms.placeholders.west_boundary}
        value={data.west}
        onChange={(e) => handleChange('west', e.target.value)}
      />
    </div>
  );
}
