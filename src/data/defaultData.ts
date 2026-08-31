import type { NakshaData } from "../types/naksha";

export const defaultNakshaData: NakshaData = {
  header: {
    format: "mp_sampada",
    customDepartmentText: "पंजीयन एवं मुद्रांक विभाग मध्य प्रदेश",
    propertyId: "",
    stampCode: "",
    stampDate: "",
  },
  property: {
    buyerName: "",
    sellerName: "",
    khasraNo: "",
    location: "",
    description: "",
    landType: "खुली भूमि (प्लॉट)",
  },
  dimensions: {
    northLen: "",
    southLen: "",
    eastWidth: "",
    westWidth: "",
  },
  boundaries: {
    north: "",
    south: "",
    east: "",
    west: "",
  },
  draftsman: {
    name: "",
    mobile: "",
    license: "",
  },
  witnesses: {
    witness1: "",
    witness2: "",
  },
  options: {
    scaleText: "1 CM = 2 M",
    showMetersInPlot: true,
    buyerBoundarySymbol: "[ — ]",
    sellerBoundarySymbol: "[ — ]",
  },
  signature: "",
};