import type { Dimensions } from '../../types/naksha';
import { Input } from '../ui/Input';
import hindiTerms from '../../data/hindi_terms.json';

interface DimensionsFormProps {
  data: Dimensions;
  onChange: (data: Dimensions) => void;
}

export function DimensionsForm({ data, onChange }: DimensionsFormProps) {
  const handleChange = (field: keyof Dimensions, value: string) => {
    const numValue = value === '' ? '' : parseFloat(value);
    onChange({ ...data, [field]: numValue });
  };

  const formatValue = (val: number | '') => {
    return val === '' ? '' : val.toString();
  };

  return (
    <div className="space-y-4">
      <Input
        id="north_len"
        type="number"
        inputMode="decimal"
        label={hindiTerms.fields.north_len}
        placeholder={hindiTerms.placeholders.north_len}
        value={formatValue(data.northLen)}
        onChange={(e) => handleChange('northLen', e.target.value)}
        min="0"
        step="0.01"
      />

      <Input
        id="south_len"
        type="number"
        inputMode="decimal"
        label={hindiTerms.fields.south_len}
        placeholder={hindiTerms.placeholders.south_len}
        value={formatValue(data.southLen)}
        onChange={(e) => handleChange('southLen', e.target.value)}
        min="0"
        step="0.01"
      />

      <Input
        id="east_width"
        type="number"
        inputMode="decimal"
        label={hindiTerms.fields.east_width}
        placeholder={hindiTerms.placeholders.east_width}
        value={formatValue(data.eastWidth)}
        onChange={(e) => handleChange('eastWidth', e.target.value)}
        min="0"
        step="0.01"
      />

      <Input
        id="west_width"
        type="number"
        inputMode="decimal"
        label={hindiTerms.fields.west_width}
        placeholder={hindiTerms.placeholders.west_width}
        value={formatValue(data.westWidth)}
        onChange={(e) => handleChange('westWidth', e.target.value)}
        min="0"
        step="0.01"
      />
    </div>
  );
}
