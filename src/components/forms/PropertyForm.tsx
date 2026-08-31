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
      <label className="block text-xs font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

function TextAreaField({
  label,
  placeholder,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div className="mb-3">
      <label className="block text-xs font-medium text-gray-700 mb-1">{label}</label>
      <textarea
        placeholder={placeholder}
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
      />
    </div>
  );
}

export default function PropertyForm({ data, onChange }: Props) {
  const t = hindiTerms;

  /* const updateHeader = (key: keyof NakshaData["header"], val: string) => {
    onChange({ ...data, header: { ...data.header, [key]: val } });
  }; */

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

  const updateWitness = (key: keyof NakshaData["witnesses"], val: string) => {
    onChange({ ...data, witnesses: { ...data.witnesses, [key]: val } });
  };

  const updateOptions = (key: keyof NakshaData["options"], val: unknown) => {
    onChange({ ...data, options: { ...data.options, [key]: val } });
  };

  const dimVal = (v: number | "") => (v === "" ? "" : String(v));

  return (
    <div className="space-y-6">
      {/* Header & State Format Section */}
      {/* <section>
        <h2 className="text-sm font-bold text-blue-900 border-b border-blue-200 pb-1 mb-3">
          {t.headings.header_info}
        </h2>
        <div className="mb-3">
          <label className="block text-xs font-medium text-gray-700 mb-1">
            {t.fields.header_format}
          </label>
          <select
            value={data.header.format}
            onChange={(e) => updateHeader("format", e.target.value as HeaderFormat)}
            className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="mp_sampada">मध्य प्रदेश (MP Sampada Portal Registry Format)</option>
            <option value="up_stamp">उत्तर प्रदेश / अन्य राज्य (State Registry Format)</option>
            <option value="standard">सामान्य (Standard Naksha Nazri)</option>
          </select>
        </div>

        {data.header.format === "mp_sampada" && (
          <div className="p-2.5 bg-amber-50 border border-amber-200 rounded text-xs text-amber-800 mb-3">
            मध्य प्रदेश पंजीयन एवं मुद्रांक विभाग (अनुसूची- II प्री-बटांकन) हेडर सक्रिय है।
          </div>
        )}

        <Field
          label={t.fields.department_name}
          placeholder={t.placeholders.department_name}
          value={data.header.customDepartmentText || ""}
          onChange={(v) => updateHeader("customDepartmentText", v)}
        />
        <div className="grid grid-cols-2 gap-2">
          <Field
            label={t.fields.property_id}
            placeholder={t.placeholders.property_id}
            value={data.header.propertyId}
            onChange={(v) => updateHeader("propertyId", v)}
          />
          <Field
            label={t.fields.stamp_code}
            placeholder={t.placeholders.stamp_code}
            value={data.header.stampCode}
            onChange={(v) => updateHeader("stampCode", v)}
          />
        </div>
        <Field
          label={t.fields.stamp_date}
          placeholder={t.placeholders.stamp_date}
          value={data.header.stampDate}
          onChange={(v) => updateHeader("stampDate", v)}
        />
      </section> */}

      {/* Property Details Section */}
      <section>
        <h2 className="text-sm font-bold text-blue-900 border-b border-blue-200 pb-1 mb-3">
          {t.headings.property_details}
        </h2>
        <TextAreaField
          label={t.fields.description}
          placeholder={t.placeholders.description}
          value={data.property.description}
          onChange={(v) => updateProperty("description", v)}
        />
        <Field
          label={t.fields.seller}
          placeholder={t.placeholders.seller}
          value={data.property.sellerName}
          onChange={(v) => updateProperty("sellerName", v)}
        />
        <Field
          label={t.fields.buyer}
          placeholder={t.placeholders.buyer}
          value={data.property.buyerName}
          onChange={(v) => updateProperty("buyerName", v)}
        />
        <div className="grid grid-cols-2 gap-2">
          <Field
            label={t.fields.khasra_no}
            placeholder={t.placeholders.khasra_no}
            value={data.property.khasraNo}
            onChange={(v) => updateProperty("khasraNo", v)}
          />
          <Field
            label={t.fields.land_type}
            placeholder={t.placeholders.land_type}
            value={data.property.landType}
            onChange={(v) => updateProperty("landType", v)}
          />
        </div>
        <Field
          label={t.fields.location}
          placeholder={t.placeholders.location}
          value={data.property.location}
          onChange={(v) => updateProperty("location", v)}
        />
      </section>

      {/* Plot Dimensions */}
      <section>
        <h2 className="text-sm font-bold text-blue-900 border-b border-blue-200 pb-1 mb-3">
          {t.headings.dimensions}
        </h2>
        <div className="grid grid-cols-2 gap-2">
          <Field
            label={t.fields.north_len}
            placeholder={t.placeholders.north_len}
            value={dimVal(data.dimensions.northLen)}
            type="number"
            onChange={(v) => updateDimension("northLen", v)}
          />
          <Field
            label={t.fields.south_len}
            placeholder={t.placeholders.south_len}
            value={dimVal(data.dimensions.southLen)}
            type="number"
            onChange={(v) => updateDimension("southLen", v)}
          />
          <Field
            label={t.fields.east_width}
            placeholder={t.placeholders.east_width}
            value={dimVal(data.dimensions.eastWidth)}
            type="number"
            onChange={(v) => updateDimension("eastWidth", v)}
          />
          <Field
            label={t.fields.west_width}
            placeholder={t.placeholders.west_width}
            value={dimVal(data.dimensions.westWidth)}
            type="number"
            onChange={(v) => updateDimension("westWidth", v)}
          />
        </div>
      </section>

      {/* Boundaries Section */}
      <section>
        <h2 className="text-sm font-bold text-blue-900 border-b border-blue-200 pb-1 mb-3">
          {t.headings.boundaries}
        </h2>
        <Field
          label={t.fields.north_boundary}
          placeholder={t.placeholders.north_boundary}
          value={data.boundaries.north}
          onChange={(v) => updateBoundary("north", v)}
        />
        <Field
          label={t.fields.south_boundary}
          placeholder={t.placeholders.south_boundary}
          value={data.boundaries.south}
          onChange={(v) => updateBoundary("south", v)}
        />
        <Field
          label={t.fields.east_boundary}
          placeholder={t.placeholders.east_boundary}
          value={data.boundaries.east}
          onChange={(v) => updateBoundary("east", v)}
        />
        <Field
          label={t.fields.west_boundary}
          placeholder={t.placeholders.west_boundary}
          value={data.boundaries.west}
          onChange={(v) => updateBoundary("west", v)}
        />
      </section>

      {/* Witnesses */}
      <section>
        <h2 className="text-sm font-bold text-blue-900 border-b border-blue-200 pb-1 mb-3">
          {t.headings.witnesses_info}
        </h2>
        <Field
          label={t.fields.witness1}
          placeholder={t.placeholders.witness1}
          value={data.witnesses.witness1}
          onChange={(v) => updateWitness("witness1", v)}
        />
        <Field
          label={t.fields.witness2}
          placeholder={t.placeholders.witness2}
          value={data.witnesses.witness2}
          onChange={(v) => updateWitness("witness2", v)}
        />
      </section>

      {/* Display Options & Scale */}
      <section>
        <h2 className="text-sm font-bold text-blue-900 border-b border-blue-200 pb-1 mb-3">
          {t.headings.display_settings}
        </h2>
        <Field
          label={t.fields.scale_text}
          placeholder={t.placeholders.scale_text}
          value={data.options.scaleText}
          onChange={(v) => updateOptions("scaleText", v)}
        />
        <div className="flex items-center gap-2 mt-2">
          <input
            type="checkbox"
            id="showMeters"
            checked={data.options.showMetersInPlot}
            onChange={(e) => updateOptions("showMetersInPlot", e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <label htmlFor="showMeters" className="text-xs text-gray-700">
            {t.fields.show_meters}
          </label>
        </div>
      </section>

      {/* Draftsman Info */}
      <section>
        <h2 className="text-sm font-bold text-blue-900 border-b border-blue-200 pb-1 mb-3">
          {t.headings.draftsman_info}
        </h2>
        <Field
          label={t.fields.draftsman_name}
          placeholder={t.placeholders.draftsman_name}
          value={data.draftsman.name}
          onChange={(v) => updateDraftsman("name", v)}
        />
        <Field
          label={t.fields.draftsman_mobile}
          placeholder={t.placeholders.draftsman_mobile}
          value={data.draftsman.mobile}
          onChange={(v) => updateDraftsman("mobile", v)}
        />
        <Field
          label={t.fields.draftsman_license}
          placeholder={t.placeholders.draftsman_license}
          value={data.draftsman.license}
          onChange={(v) => updateDraftsman("license", v)}
        />
      </section>
    </div>
  );
}

