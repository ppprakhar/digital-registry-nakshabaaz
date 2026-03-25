import type { DraftsmanProfile } from '../../types/naksha';
import { Input } from '../ui/Input';
import hindiTerms from '../../data/hindi_terms.json';

interface DraftsmanSettingsProps {
  data: DraftsmanProfile;
  onChange: (data: DraftsmanProfile) => void;
}

export function DraftsmanSettings({ data, onChange }: DraftsmanSettingsProps) {
  const handleChange = (field: keyof DraftsmanProfile, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-4">
      <Input
        id="draftsman_name"
        label={hindiTerms.fields.draftsman_name}
        placeholder={hindiTerms.placeholders.draftsman_name}
        value={data.name}
        onChange={(e) => handleChange('name', e.target.value)}
      />

      <Input
        id="draftsman_mobile"
        type="tel"
        inputMode="numeric"
        label={hindiTerms.fields.draftsman_mobile}
        placeholder={hindiTerms.placeholders.draftsman_mobile}
        value={data.mobile}
        onChange={(e) => handleChange('mobile', e.target.value)}
      />

      <Input
        id="draftsman_license"
        label={hindiTerms.fields.draftsman_license}
        placeholder={hindiTerms.placeholders.draftsman_license}
        value={data.license}
        onChange={(e) => handleChange('license', e.target.value)}
      />
    </div>
  );
}
