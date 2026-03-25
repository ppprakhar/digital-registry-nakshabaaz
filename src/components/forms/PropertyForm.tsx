import type { NakshaData } from "../../types/naksha";
import hindiTerms from "../../data/hindi_terms.json";

interface Props {
  data: NakshaData;
  onChange: (updated: NakshaData) => void;
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="mb-3">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

export default function PropertyForm({ data, onChange }: Props) {
  const t = hindiTerms;

  const updateProperty = (key: keyof NakshaData["property"], val: string) => {
    onChange({ ...data, property: { ...data.property, [key]: val } });
  };

  const updateDimension = (key: keyof NakshaData["dimensions"], val: string) => {
    const num = val === "" ? "" : parseFloat(val);
    onChange({ ...data, dimensions: { ...data.dimensions, [key]: num } });
  };

  const updateBoundary = (key: keyof NakshaData["boundaries"], val: string) => {
    onChange({ ...data, boundaries: { ...data.boundaries, [key]: val } });
  };

  const updateDraftsman = (key: keyof NakshaData["draftsman"], val: string) => {
    onChange({ ...data, draftsman: { ...data.draftsman, [key]: val } });
  };

  const dimVal = (v: number | "") => (v === "" ? "" : String(v));

  return (
    <div className="space-y-6">
      <section>
        <h2 className="text-base font-semibold text-blue-800 border-b border-blue-200 pb-1 mb-3">
          {t.headings.property_details}
        </h2>
        <Field label={t.fields.buyer} placeholder={t.placeholders.buyer} value={data.property.buyerName} onChange={(v) => updateProperty("buyerName", v)} />
        <Field label={t.fields.seller} placeholder={t.placeholders.seller} value={data.property.sellerName} onChange={(v) => updateProperty("sellerName", v)} />
        <Field label={t.fields.khasra_no} placeholder={t.placeholders.khasra_no} value={data.property.khasraNo} onChange={(v) => updateProperty("khasraNo", v)} />
        <Field label={t.fields.location} placeholder={t.placeholders.location} value={data.property.location} onChange={(v) => updateProperty("location", v)} />
      </section>

      <section>
        <h2 className="text-base font-semibold text-blue-800 border-b border-blue-200 pb-1 mb-3">
          {t.headings.dimensions}
        </h2>
        <Field label={t.fields.north_len} placeholder={t.placeholders.north_len} value={dimVal(data.dimensions.northLen)} type="number" onChange={(v) => updateDimension("northLen", v)} />
        <Field label={t.fields.south_len} placeholder={t.placeholders.south_len} value={dimVal(data.dimensions.southLen)} type="number" onChange={(v) => updateDimension("southLen", v)} />
        <Field label={t.fields.east_width} placeholder={t.placeholders.east_width} value={dimVal(data.dimensions.eastWidth)} type="number" onChange={(v) => updateDimension("eastWidth", v)} />
        <Field label={t.fields.west_width} placeholder={t.placeholders.west_width} value={dimVal(data.dimensions.westWidth)} type="number" onChange={(v) => updateDimension("westWidth", v)} />
      </section>

      <section>
        <h2 className="text-base font-semibold text-blue-800 border-b border-blue-200 pb-1 mb-3">
          {t.headings.boundaries}
        </h2>
        <Field label={t.fields.north_boundary} placeholder={t.placeholders.north_boundary} value={data.boundaries.north} onChange={(v) => updateBoundary("north", v)} />
        <Field label={t.fields.south_boundary} placeholder={t.placeholders.south_boundary} value={data.boundaries.south} onChange={(v) => updateBoundary("south", v)} />
        <Field label={t.fields.east_boundary} placeholder={t.placeholders.east_boundary} value={data.boundaries.east} onChange={(v) => updateBoundary("east", v)} />
        <Field label={t.fields.west_boundary} placeholder={t.placeholders.west_boundary} value={data.boundaries.west} onChange={(v) => updateBoundary("west", v)} />
      </section>

      <section>
        <h2 className="text-base font-semibold text-blue-800 border-b border-blue-200 pb-1 mb-3">
          {t.headings.draftsman_info}
        </h2>
        <Field label={t.fields.draftsman_name} placeholder={t.placeholders.draftsman_name} value={data.draftsman.name} onChange={(v) => updateDraftsman("name", v)} />
        <Field label={t.fields.draftsman_mobile} placeholder={t.placeholders.draftsman_mobile} value={data.draftsman.mobile} onChange={(v) => updateDraftsman("mobile", v)} />
        <Field label={t.fields.draftsman_license} placeholder={t.placeholders.draftsman_license} value={data.draftsman.license} onChange={(v) => updateDraftsman("license", v)} />
      </section>
    </div>
  );
}
