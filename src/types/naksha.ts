export type HeaderFormat = "mp_sampada" | "up_stamp" | "standard";

export type DocumentHeader = {
  format: HeaderFormat;
  customDepartmentText?: string;
  propertyId: string;
  stampCode: string;
  stampDate: string;
};

export type PropertyDetails = {
  buyerName: string;
  sellerName: string;
  khasraNo: string;
  location: string;
  description: string;
  landType: string;
};

export type Dimensions = {
  northLen: number | "";
  southLen: number | "";
  eastWidth: number | "";
  westWidth: number | "";
};

export type Boundaries = {
  north: string;
  south: string;
  east: string;
  west: string;
};

export type DraftsmanProfile = {
  name: string;
  mobile: string;
  license: string;
};

export type Witnesses = {
  witness1: string;
  witness2: string;
};

export type DisplayOptions = {
  scaleText: string;
  showMetersInPlot: boolean;
  buyerBoundarySymbol: string;
  sellerBoundarySymbol: string;
};

export type NakshaData = {
  header: DocumentHeader;
  property: PropertyDetails;
  dimensions: Dimensions;
  boundaries: Boundaries;
  draftsman: DraftsmanProfile;
  witnesses: Witnesses;
  options: DisplayOptions;
  signature: string;
};

export type CalculatedValues = {
  areaSqFt: number;
  areaSqMeter: number;
  areaSqYard: number;
  avgLength: number;
  avgWidth: number;
};

export type HindiTerms = {
  app_title: string;
  headings: Record<string, string>;
  fields: Record<string, string>;
  placeholders: Record<string, string>;
  labels: Record<string, string>;
  units: Record<string, string>;
  map_labels: Record<string, string>;
  settings: Record<string, string>;
  messages: Record<string, string>;
  buttons: Record<string, string>;
  validation: Record<string, string>;
  disclaimers: Record<string, string>;
};

