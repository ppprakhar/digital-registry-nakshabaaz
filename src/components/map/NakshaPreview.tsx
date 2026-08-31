import { forwardRef } from "react";
import type { NakshaData, CalculatedValues } from "../../types/naksha";
import NorthArrow from "./NorthArrow";
import hindiTerms from "../../data/hindi_terms.json";
import { transliterate } from "../../utils/transliterate";

interface Props {
  data: NakshaData;
  calculations: CalculatedValues;
}

const t = hindiTerms;

const SVG_W = 595;
const SVG_H = 820;

// Central SVG Plot Box Boundaries
const PLOT_X = 75;
const PLOT_Y = 280;
const PLOT_W = 445;
const PLOT_H = 290;

type PlotPoints = {
  tl: { x: number; y: number };
  tr: { x: number; y: number };
  br: { x: number; y: number };
  bl: { x: number; y: number };
  isEmpty: boolean;
};

function getPlotPoints(
  north: number,
  south: number,
  east: number,
  west: number
): PlotPoints {
  const cx = PLOT_X + PLOT_W / 2;
  const cy = PLOT_Y + PLOT_H / 2;

  const hasData = north > 0 || south > 0 || east > 0 || west > 0;

  if (!hasData) {
    const hw = PLOT_W * 0.4;
    const hh = PLOT_H * 0.4;
    return {
      tl: { x: cx - hw, y: cy - hh },
      tr: { x: cx + hw, y: cy - hh },
      br: { x: cx + hw, y: cy + hh },
      bl: { x: cx - hw, y: cy + hh },
      isEmpty: true,
    };
  }

  const hMax = Math.max(north, south, 1);
  const vMax = Math.max(east, west, 1);
  const scH = (PLOT_W * 0.76) / hMax;
  const scV = (PLOT_H * 0.76) / vMax;
  const sc = Math.min(scH, scV);

  const nwPx = north > 0 ? north * sc : south > 0 ? south * sc : PLOT_W * 0.4;
  const swPx = south > 0 ? south * sc : north > 0 ? north * sc : PLOT_W * 0.4;
  const ehPx = east > 0 ? east * sc : west > 0 ? west * sc : PLOT_H * 0.4;
  const whPx = west > 0 ? west * sc : east > 0 ? east * sc : PLOT_H * 0.4;

  const totalH = Math.max(ehPx, whPx);
  const y0 = cy - totalH / 2;

  return {
    tl: { x: cx - nwPx / 2, y: y0 },
    tr: { x: cx + nwPx / 2, y: y0 },
    br: { x: cx + swPx / 2, y: y0 + ehPx },
    bl: { x: cx - swPx / 2, y: y0 + whPx },
    isEmpty: false,
  };
}

const NakshaPreview = forwardRef<HTMLDivElement, Props>(({ data, calculations }, ref) => {
  const north = typeof data.dimensions.northLen === "number" ? data.dimensions.northLen : 0;
  const south = typeof data.dimensions.southLen === "number" ? data.dimensions.southLen : 0;
  const east  = typeof data.dimensions.eastWidth === "number" ? data.dimensions.eastWidth : 0;
  const west  = typeof data.dimensions.westWidth === "number" ? data.dimensions.westWidth : 0;

  const hasData = north > 0 || south > 0 || east > 0 || west > 0;

  const pts = getPlotPoints(north, south, east, west);
  const polyStr = `${pts.tl.x},${pts.tl.y} ${pts.tr.x},${pts.tr.y} ${pts.br.x},${pts.br.y} ${pts.bl.x},${pts.bl.y}`;

  const midTop    = { x: (pts.tl.x + pts.tr.x) / 2, y: pts.tl.y };
  const midBottom = { x: (pts.bl.x + pts.br.x) / 2, y: (pts.bl.y + pts.br.y) / 2 };
  const midLeft   = { x: (pts.tl.x + pts.bl.x) / 2, y: (pts.tl.y + pts.bl.y) / 2 };
  const midRight  = { x: (pts.tr.x + pts.br.x) / 2, y: (pts.tr.y + pts.br.y) / 2 };

  const polyCx = (pts.tl.x + pts.tr.x + pts.br.x + pts.bl.x) / 4;
  const polyCy = (pts.tl.y + pts.tr.y + pts.br.y + pts.bl.y) / 4;

  const bottomY = Math.max(pts.bl.y, pts.br.y);
  const topY = Math.min(pts.tl.y, pts.tr.y);

  const xlate = (s: string) => transliterate(s);

  const buyerName  = xlate(data.property.buyerName)  || t.labels.dash;
  const sellerName = xlate(data.property.sellerName) || t.labels.dash;
  const khasraNo   = xlate(data.property.khasraNo);
  const location   = xlate(data.property.location);
  const description = xlate(data.property.description);
  const landType   = xlate(data.property.landType) || "खुली भूमि (प्लॉट)";
  const bNorth     = xlate(data.boundaries.north);
  const bSouth     = xlate(data.boundaries.south);
  const bEast      = xlate(data.boundaries.east);
  const bWest      = xlate(data.boundaries.west);
  const dName      = xlate(data.draftsman.name);
  const dMobile    = data.draftsman.mobile;
  const dLicense   = xlate(data.draftsman.license);
  const witness1   = xlate(data.witnesses.witness1);
  const witness2   = xlate(data.witnesses.witness2);

  // Meter conversions for inside plot box display
  const northMeter = (north * 0.3048).toFixed(2);
  const southMeter = (south * 0.3048).toFixed(2);
  const eastMeter  = (east * 0.3048).toFixed(2);
  const westMeter  = (west * 0.3048).toFixed(2);

  const scaleDisplay = data.options.scaleText || (hasData ? `1CM = 2M` : "1CM = 2M");

  const isMpSampada = false; // data.header.format === "mp_sampada";
  const deptTitle = false; // data.header.customDepartmentText || (isMpSampada ? "पंजीयन एवं मुद्रांक विभाग मध्य प्रदेश" : "पंजीयन एवं मुद्रांक विभाग");

  return (
    <div
      ref={ref}
      id="print-area"
      className="bg-white border border-gray-300 shadow-sm mx-auto my-4"
      style={{ width: "210mm", minHeight: "297mm", padding: "8mm", boxSizing: "border-box" }}
    >
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        width="100%"
        style={{ fontFamily: "'Noto Sans Devanagari', 'Hind', sans-serif" }}
      >
        {/* Outer Printable Border */}
        <rect x="10" y="10" width={SVG_W - 20} height={SVG_H - 20} fill="white" stroke="black" strokeWidth="1.5" />
        <rect x="13" y="13" width={SVG_W - 26} height={SVG_H - 26} fill="none" stroke="black" strokeWidth="0.5" />

        {/* --- HEADER SECTION --- */}
        {deptTitle && (<text x={SVG_W / 2} y="36" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#000">
          {deptTitle}
        </text>)}

        {isMpSampada && (
          <>
            <text x="25" y="52" fontSize="9" fill="#333">
              {data.header.stampCode ? `${t.labels.stamp_code_prefix} : ${data.header.stampCode}` : "ई-स्टाम्प कोड : 01012208032026000500"}
            </text>
            <text x={SVG_W - 25} y="52" textAnchor="end" fontSize="9" fill="#333">
              {data.header.stampDate ? `${t.labels.stamp_date_prefix} : ${data.header.stampDate}` : "ई-स्टाम्पिंग तिथि : 08-03-2026"}
            </text>
            <line x1="20" y1="58" x2={SVG_W - 20} y2="58" stroke="black" strokeWidth="0.8" />

            <text x={SVG_W / 2} y="72" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#000">
              अनुसूची- II: प्रत्येक संपत्ति का प्री-बटांकन रेखाचित्र/मानचित्र
            </text>

            <text x="25" y="88" fontSize="9.5" fontWeight="bold" fill="#000">
              {t.labels.property_id_prefix} : {data.header.propertyId || "1571730129"}
            </text>
          </>
        )}

        <text x={SVG_W / 2} y={isMpSampada ? "106" : "60"} textAnchor="middle" fontSize="14" fontWeight="bold" textDecoration="underline" fill="#000">
          मानचित्र
        </text>

        <line x1="20" y1={isMpSampada ? "114" : "68"} x2={SVG_W - 20} y2={isMpSampada ? "114" : "68"} stroke="black" strokeWidth="1" />

        {/* --- UPPER DETAILS BLOCK (HANDWRITTEN FORMAT MATCH) --- */}
        {(() => {
          let curY = isMpSampada ? 130 : 86;
          const leftX = 25;
          return (
            <g fontSize="10" fill="#000">
              {/* नक्शा विवरण / Note paragraph */}
              <text x={leftX} y={curY} fontWeight="bold">नक्शा :-</text>
              <text x={leftX + 45} y={curY} fontSize="9.5">
                {description || "एक किता खुली भूमि (प्लॉट) स्थित वार्ड न० 04 मौजा..."}
              </text>

              {/* विक्रेता Details */}
              {curY += 17}
              <text x={leftX} y={curY} fontWeight="bold">विक्रेता :-</text>
              <text x={leftX + 45} y={curY} fontSize="9.5">
                {sellerName}
              </text>

              {/* क्रेता Details */}
              {curY += 17}
              <text x={leftX} y={curY} fontWeight="bold">क्रेता :-</text>
              <text x={leftX + 45} y={curY} fontSize="9.5">
                {buyerName}
              </text>

              {/* क्षेत्रफल Line (Square Feet emphasized) */}
              {curY += 17}
              <text x={leftX} y={curY} fontWeight="bold">क्षेत्रफल :-</text>
              <text x={leftX + 55} y={curY} fontSize="9.5">
                {calculations.areaSqFt > 0
                  ? `${calculations.areaSqFt.toFixed(2)} वर्ग फीट (यानि ${calculations.areaSqMeter.toFixed(2)} वर्ग मीटर | ${calculations.areaSqYard.toFixed(2)} वर्ग गज)`
                  : `— वर्ग फीट (यानि — वर्ग मीटर)`}
              </text>

              {/* स्केल & सीमा संकेत */}
              {curY += 17}
              <text x={leftX} y={curY} fontWeight="bold">स्केल :-</text>
              <text x={leftX + 42} y={curY} fontSize="9.5">{scaleDisplay}</text>

              <text x={leftX + 160} y={curY} fontWeight="bold">सीमा विक्रेता :-</text>
              <text x={leftX + 230} y={curY} fontSize="9.5">[ — ]</text>

              <text x={leftX + 300} y={curY} fontWeight="bold">सीमा क्रेता :-</text>
              <text x={leftX + 365} y={curY} fontSize="9.5">[ — ]</text>
            </g>
          );
        })()}

        {/* --- CENTRAL SVG MAP DIAGRAM AREA --- */}

        {/* Background Plot Polygon */}
        <polygon
          points={polyStr}
          fill="#fffef0"
          stroke="black"
          strokeWidth="2.5"
          strokeDasharray={pts.isEmpty ? "6,3" : undefined}
        />

        {/* Inner Border Line (Handwritten Double-line aesthetic) */}
        {!pts.isEmpty && (
          <polygon
            points={`${pts.tl.x + 4},${pts.tl.y + 4} ${pts.tr.x - 4},${pts.tr.y + 4} ${pts.br.x - 4},${pts.br.y - 4} ${pts.bl.x + 4},${pts.bl.y - 4}`}
            fill="none"
            stroke="#555"
            strokeWidth="0.8"
          />
        )}

        {/* North Direction & Top Boundary (उत्तर) */}
        <text x={midTop.x} y={topY - 32} textAnchor="middle" fontSize="11" fontWeight="bold" fill="black">
          उत्तर
        </text>
        {bNorth && (
          <text x={midTop.x} y={topY - 18} textAnchor="middle" fontSize="9.5" fill="#111">
            {bNorth}
          </text>
        )}
        {north > 0 && (
          <text x={midTop.x} y={topY - 5} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#000">
            {north}' (फुट)
          </text>
        )}

        {/* South Direction & Bottom Boundary (दक्षिण) */}
        {south > 0 && (
          <text x={midBottom.x} y={bottomY + 14} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#000">
            {south}' (फुट)
          </text>
        )}
        {bSouth && (
          <text x={midBottom.x} y={bottomY + 27} textAnchor="middle" fontSize="9.5" fill="#111">
            {bSouth}
          </text>
        )}
        <text x={midBottom.x} y={bottomY + 41} textAnchor="middle" fontSize="11" fontWeight="bold" fill="black">
          दक्षिण
        </text>

        {/* West Direction & Left Boundary (पश्चिम) */}
        <text
          x={PLOT_X - 45}
          y={midLeft.y}
          textAnchor="middle"
          fontSize="11"
          fontWeight="bold"
          fill="black"
        >
          पश्चिम
        </text>
        {bWest && (
          <text
            x={midLeft.x - 8}
            y={midLeft.y - 10}
            textAnchor="end"
            fontSize="9"
            fill="#111"
          >
            {bWest}
          </text>
        )}
        {west > 0 && (
          <text
            x={midLeft.x - 8}
            y={midLeft.y + 6}
            textAnchor="end"
            fontSize="10"
            fontWeight="bold"
            fill="#000"
          >
            {west}' (फुट)
          </text>
        )}

        {/* East Direction & Right Boundary (पूर्व) */}
        <text
          x={PLOT_X + PLOT_W + 45}
          y={midRight.y}
          textAnchor="middle"
          fontSize="11"
          fontWeight="bold"
          fill="black"
        >
          पूर्व
        </text>
        {bEast && (
          <text
            x={midRight.x + 8}
            y={midRight.y - 10}
            textAnchor="start"
            fontSize="9"
            fill="#111"
          >
            {bEast}
          </text>
        )}
        {east > 0 && (
          <text
            x={midRight.x + 8}
            y={midRight.y + 6}
            textAnchor="start"
            fontSize="10"
            fontWeight="bold"
            fill="#000"
          >
            {east}' (फुट)
          </text>
        )}

        {/* Plot Interior Labels */}
        <text x={polyCx} y={polyCy - 20} textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#000">
          {landType}
        </text>

        {khasraNo && (
          <text x={polyCx} y={polyCy - 4} textAnchor="middle" fontSize="9" fill="#222">
            {t.labels.khasra_prefix}: {khasraNo}
          </text>
        )}

        {/* Meter conversions inside plot if enabled */}
        {data.options.showMetersInPlot && hasData && (
          <text x={polyCx} y={polyCy + 12} textAnchor="middle" fontSize="8" fill="#444">
            ({northMeter}M / {southMeter}M x {eastMeter}M / {westMeter}M)
          </text>
        )}

        {location && (
          <text x={polyCx} y={polyCy + 25} textAnchor="middle" fontSize="8" fill="#555">
            {location}
          </text>
        )}

        {/* North Arrow Component */}
        <NorthArrow x={SVG_W - 55} y={PLOT_Y + 10} size={32} label="उत्तर" />

        {/* --- LOWER SECTION: CONSENT NOTE, WITNESSES & SIGNATURES --- */}

        {/* Horizontal Separator */}
        <line x1="20" y1="620" x2={SVG_W - 20} y2="620" stroke="black" strokeWidth="1" />

        {/* Consent Note */}
        <text x="25" y="635" fontSize="9.5" fontWeight="bold" fill="#000">
          {t.map_labels.consent_note}
        </text>

        {/* 3-Column Footer Grid for Witnesses, Parties & Draftsman */}
        {/* Column 1: साक्षीगण (Witnesses) */}
        <text x="25" y="660" fontSize="10" fontWeight="bold" fill="#000" textDecoration="underline">
          {t.map_labels.witnesses_sig}
        </text>
        <text x="25" y="678" fontSize="9" fill="#222">
          ① {witness1 || "___________________"}
        </text>
        <text x="25" y="698" fontSize="9" fill="#222">
          ② {witness2 || "___________________"}
        </text>

        {/* Column 2: हस्ताक्षर विक्रेता / क्रेता */}
        <text x="220" y="660" fontSize="10" fontWeight="bold" fill="#000" textDecoration="underline">
          पक्षकारों के हस्ताक्षर
        </text>
        <text x="220" y="678" fontSize="9" fill="#222">
          {t.map_labels.seller_sig}: ________________
        </text>
        <text x="220" y="698" fontSize="9" fill="#222">
          {t.map_labels.buyer_sig}: ________________
        </text>

        {/* Column 3: हस्ताक्षर नक्शेबाज़ (Draftsman & Digital Signature) */}
        <text x="410" y="660" fontSize="10" fontWeight="bold" fill="#000" textDecoration="underline">
          {t.map_labels.draftsman_sig}
        </text>
        {dName && (
          <text x="410" y="674" fontSize="8.5" fill="#333">
            {t.labels.name_prefix}: {dName}
          </text>
        )}
        {dMobile && (
          <text x="410" y="685" fontSize="8.5" fill="#333">
            {t.labels.mobile_prefix}: {dMobile}
          </text>
        )}
        {dLicense && (
          <text x="410" y="696" fontSize="8" fill="#555">
            {t.labels.license_prefix}: {dLicense}
          </text>
        )}

        {data.signature ? (
          <image
            href={data.signature}
            x="410"
            y="700"
            width="140"
            height="50"
            preserveAspectRatio="xMidYMid meet"
          />
        ) : (
          <g>
            <line x1="410" y1="735" x2="550" y2="735" stroke="#666" strokeWidth="1" strokeDasharray="3,2" />
            <text x="440" y="730" fontSize="8" fill="#888">(डिजिटल हस्ताक्षर)</text>
          </g>
        )}

        {/* Bottom Document Metadata Footer */}
        <line x1="20" y1="765" x2={SVG_W - 20} y2="765" stroke="#aaa" strokeWidth="0.5" />
        <text x="25" y="780" fontSize="8" fill="#555">
          {t.map_labels.source_note}
        </text>
        <text x={SVG_W - 25} y="780" textAnchor="end" fontSize="8" fill="#555">
          मानचित्र प्राप्त करने की तिथि और समय: {data.header.stampDate || "08-03-2026 01:01:12 PM"}
        </text>

        <text x={SVG_W / 2} y="798" textAnchor="middle" fontSize="7.5" fill="#777">
          {t.disclaimers.legal_note}
        </text>
      </svg>
    </div>
  );
});

NakshaPreview.displayName = "NakshaPreview";
export default NakshaPreview;

