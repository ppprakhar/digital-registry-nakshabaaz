import { forwardRef } from "react";
import type { NakshaData, CalculatedValues } from "../../types/naksha";
import NorthArrow from "./NorthArrow";
import hindiTerms from "../../data/hindi_terms.json";
import { transliterate } from "../../utils/transliterate";

interface Props {
  data: NakshaData;
  calculations: CalculatedValues;
  signatureImage: string;
}

const t = hindiTerms;

const NakshaPreview = forwardRef<HTMLDivElement, Props>(
  ({ data, calculations, signatureImage }, ref) => {
    const svgW = 540;
    const svgH = 680;

    const plotX = 80;
    const plotY = 100;
    const plotW = 360;
    const plotH = 300;

    const north = typeof data.dimensions.northLen === "number" ? data.dimensions.northLen : 0;
    const south = typeof data.dimensions.southLen === "number" ? data.dimensions.southLen : 0;
    const east  = typeof data.dimensions.eastWidth === "number" ? data.dimensions.eastWidth : 0;
    const west  = typeof data.dimensions.westWidth === "number" ? data.dimensions.westWidth : 0;

    const maxDim = Math.max(north, south, east, west, 1);
    const scaleVal = Math.ceil(maxDim / 10) * 10;

    const getPlotPoints = () => {
      const scaleX = plotW / Math.max(north, south, 1);
      const scaleY = plotH / Math.max(east, west, 1);
      const sc = Math.min(scaleX, scaleY, (plotW / maxDim) * 0.9);

      const nw = north * sc;
      const sw = south * sc;
      const eh = east  * sc;
      const wh = west  * sc;

      const maxW = Math.max(nw, sw);
      const maxH = Math.max(eh, wh);
      const cx = plotX + plotW / 2;
      const cy = plotY + plotH / 2;

      const x0 = cx - maxW / 2;
      const y0 = cy - maxH / 2;

      return {
        tl: { x: x0,      y: y0 },
        tr: { x: x0 + nw, y: y0 },
        br: { x: x0 + sw, y: y0 + eh },
        bl: { x: x0,      y: y0 + wh },
        nw, sw, eh, wh, maxW, maxH, x0, y0, cx, cy, sc,
      };
    };

    const pts = getPlotPoints();
    const polyStr = `${pts.tl.x},${pts.tl.y} ${pts.tr.x},${pts.tr.y} ${pts.br.x},${pts.br.y} ${pts.bl.x},${pts.bl.y}`;

    const midTop    = { x: (pts.tl.x + pts.tr.x) / 2, y: pts.tl.y };
    const midBottom = { x: (pts.bl.x + pts.br.x) / 2, y: (pts.bl.y + pts.br.y) / 2 };
    const midLeft   = { x: pts.tl.x, y: (pts.tl.y + pts.bl.y) / 2 };
    const midRight  = { x: pts.tr.x, y: (pts.tr.y + pts.br.y) / 2 };
    const cx = (pts.tl.x + pts.tr.x + pts.br.x + pts.bl.x) / 4;
    const cy = (pts.tl.y + pts.tr.y + pts.br.y + pts.bl.y) / 4;

    const tl = (str: string) => transliterate(str);

    const buyerName   = tl(data.property.buyerName)   || t.labels.dash;
    const sellerName  = tl(data.property.sellerName)  || t.labels.dash;
    const khasraNo    = tl(data.property.khasraNo);
    const location    = tl(data.property.location);
    const bNorth      = tl(data.boundaries.north);
    const bSouth      = tl(data.boundaries.south);
    const bEast       = tl(data.boundaries.east);
    const bWest       = tl(data.boundaries.west);
    const dName       = tl(data.draftsman.name);
    const dMobile     = data.draftsman.mobile;
    const dLicense    = tl(data.draftsman.license);

    return (
      <div
        ref={ref}
        id="print-area"
        className="bg-white border border-gray-300"
        style={{ width: "210mm", minHeight: "297mm", padding: "10mm", boxSizing: "border-box" }}
      >
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          width="100%"
          style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
        >
          <rect x="0" y="0" width={svgW} height={svgH} fill="white" stroke="black" strokeWidth="2" />

          <text x={svgW / 2} y="28" textAnchor="middle" fontSize="16" fontWeight="bold" fill="black">
            {t.headings.preview}
          </text>
          <line x1="20" y1="38" x2={svgW - 20} y2="38" stroke="black" strokeWidth="1" />

          <polygon points={polyStr} fill="#fffde7" stroke="black" strokeWidth="2.5" />

          {north > 0 && (
            <text x={midTop.x} y={midTop.y - 8} textAnchor="middle" fontSize="10" fill="#333">
              {north} {t.units.foot}
            </text>
          )}
          {south > 0 && (
            <text x={midBottom.x} y={midBottom.y + 14} textAnchor="middle" fontSize="10" fill="#333">
              {south} {t.units.foot}
            </text>
          )}
          {west > 0 && (
            <text x={midLeft.x - 8} y={midLeft.y} textAnchor="end" fontSize="10" fill="#333">
              {west} {t.units.foot}
            </text>
          )}
          {east > 0 && (
            <text x={midRight.x + 8} y={midRight.y} textAnchor="start" fontSize="10" fill="#333">
              {east} {t.units.foot}
            </text>
          )}

          {bNorth && (
            <text x={midTop.x} y={midTop.y - 22} textAnchor="middle" fontSize="9" fill="#555">
              ({bNorth})
            </text>
          )}
          {bSouth && (
            <text x={midBottom.x} y={midBottom.y + 28} textAnchor="middle" fontSize="9" fill="#555">
              ({bSouth})
            </text>
          )}
          {bWest && (
            <text x={midLeft.x - 8} y={midLeft.y + 14} textAnchor="end" fontSize="9" fill="#555">
              ({bWest})
            </text>
          )}
          {bEast && (
            <text x={midRight.x + 8} y={midRight.y + 14} textAnchor="start" fontSize="9" fill="#555">
              ({bEast})
            </text>
          )}

          <text x={cx} y={cy - 20} textAnchor="middle" fontSize="9" fill="#333">
            {t.labels.buyer_prefix}: {buyerName}
          </text>
          <text x={cx} y={cy - 6} textAnchor="middle" fontSize="9" fill="#333">
            {t.labels.seller_prefix}: {sellerName}
          </text>
          {khasraNo && (
            <text x={cx} y={cy + 8} textAnchor="middle" fontSize="9" fill="#333">
              {t.labels.khasra_prefix}: {khasraNo}
            </text>
          )}
          {location && (
            <text x={cx} y={cy + 22} textAnchor="middle" fontSize="8" fill="#555">
              {location}
            </text>
          )}

          <text x={midTop.x} y={plotY - 10} textAnchor="middle" fontSize="10" fontWeight="bold" fill="black">
            {t.map_labels.north}
          </text>
          <text x={midBottom.x} y={plotY + plotH + 35} textAnchor="middle" fontSize="10" fontWeight="bold" fill="black">
            {t.map_labels.south}
          </text>
          <text
            x={plotX - 22}
            y={plotY + plotH / 2}
            textAnchor="middle"
            fontSize="10"
            fontWeight="bold"
            fill="black"
            transform={`rotate(-90, ${plotX - 22}, ${plotY + plotH / 2})`}
          >
            {t.map_labels.west}
          </text>
          <text
            x={plotX + plotW + 22}
            y={plotY + plotH / 2}
            textAnchor="middle"
            fontSize="10"
            fontWeight="bold"
            fill="black"
            transform={`rotate(90, ${plotX + plotW + 22}, ${plotY + plotH / 2})`}
          >
            {t.map_labels.east}
          </text>

          <NorthArrow x={svgW - 55} y={plotY + 20} size={35} />

          <line x1="20" y1={svgH - 180} x2={svgW - 20} y2={svgH - 180} stroke="black" strokeWidth="1" />

          <text x="30" y={svgH - 160} fontSize="10" fill="black" fontWeight="bold">
            {t.map_labels.area}:
          </text>
          {calculations.areaSqFt > 0 && (
            <>
              <text x="30" y={svgH - 145} fontSize="10" fill="black">
                {calculations.areaSqFt.toFixed(2)} {t.map_labels.sq_ft}
              </text>
              <text x="30" y={svgH - 130} fontSize="10" fill="black">
                {calculations.areaSqYard.toFixed(2)} {t.map_labels.sq_yard}
              </text>
            </>
          )}

          <text x="30" y={svgH - 110} fontSize="9" fill="#555">
            {t.map_labels.scale}: {t.units.one_inch_equals} {scaleVal} {t.units.foot} ({t.labels.estimated})
          </text>

          <text x="30" y={svgH - 88} fontSize="8.5" fill="#555">
            {t.disclaimers.area_note}
          </text>
          <text x="30" y={svgH - 74} fontSize="8.5" fill="#555">
            {t.disclaimers.legal_note}
          </text>

          <line x1={svgW / 2} y1={svgH - 180} x2={svgW / 2} y2={svgH - 20} stroke="#ccc" strokeWidth="0.5" />

          <text x={svgW / 2 + 15} y={svgH - 162} fontSize="10" fill="black" fontWeight="bold">
            {t.map_labels.signature}
          </text>
          {dName && (
            <text x={svgW / 2 + 15} y={svgH - 147} fontSize="9" fill="#333">
              {t.labels.name_prefix}: {dName}
            </text>
          )}
          {dMobile && (
            <text x={svgW / 2 + 15} y={svgH - 133} fontSize="9" fill="#333">
              {t.labels.mobile_prefix}: {dMobile}
            </text>
          )}
          {dLicense && (
            <text x={svgW / 2 + 15} y={svgH - 119} fontSize="9" fill="#333">
              {t.labels.license_prefix}: {dLicense}
            </text>
          )}

          {signatureImage ? (
            <image
              href={signatureImage}
              x={svgW / 2 + 15}
              y={svgH - 108}
              width="130"
              height="55"
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
            <rect
              x={svgW / 2 + 15}
              y={svgH - 108}
              width="130"
              height="55"
              fill="none"
              stroke="#aaa"
              strokeDasharray="4,2"
            />
          )}
        </svg>
      </div>
    );
  }
);

NakshaPreview.displayName = "NakshaPreview";
export default NakshaPreview;
