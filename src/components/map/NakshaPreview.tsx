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

const SVG_W = 540;
const SVG_H = 700;
const PLOT_X = 70;
const PLOT_Y = 90;
const PLOT_W = 390;
const PLOT_H = 320;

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
    const hw = PLOT_W * 0.42;
    const hh = PLOT_H * 0.42;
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
  const scH = (PLOT_W * 0.82) / hMax;
  const scV = (PLOT_H * 0.82) / vMax;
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
  const maxDim = Math.max(north, south, east, west);
  const scaleVal = hasData ? Math.ceil(maxDim / 10) * 10 : null;

  const pts = getPlotPoints(north, south, east, west);
  const polyStr = `${pts.tl.x},${pts.tl.y} ${pts.tr.x},${pts.tr.y} ${pts.br.x},${pts.br.y} ${pts.bl.x},${pts.bl.y}`;

  const midTop    = { x: (pts.tl.x + pts.tr.x) / 2, y: pts.tl.y };
  const midBottom = { x: (pts.bl.x + pts.br.x) / 2, y: (pts.bl.y + pts.br.y) / 2 };
  const midLeft   = { x: (pts.tl.x + pts.bl.x) / 2, y: (pts.tl.y + pts.bl.y) / 2 };
  const midRight  = { x: (pts.tr.x + pts.br.x) / 2, y: (pts.tr.y + pts.br.y) / 2 };

  const polyCx = (pts.tl.x + pts.tr.x + pts.br.x + pts.bl.x) / 4;
  const polyCy = (pts.tl.y + pts.tr.y + pts.br.y + pts.bl.y) / 4;

  const bottomY = Math.max(pts.bl.y, pts.br.y);

  const xlate = (s: string) => transliterate(s);

  const buyerName  = xlate(data.property.buyerName)  || t.labels.dash;
  const sellerName = xlate(data.property.sellerName) || t.labels.dash;
  const khasraNo   = xlate(data.property.khasraNo);
  const location   = xlate(data.property.location);
  const bNorth     = xlate(data.boundaries.north);
  const bSouth     = xlate(data.boundaries.south);
  const bEast      = xlate(data.boundaries.east);
  const bWest      = xlate(data.boundaries.west);
  const dName      = xlate(data.draftsman.name);
  const dMobile    = data.draftsman.mobile;
  const dLicense   = xlate(data.draftsman.license);

  const FOOTER_Y = SVG_H - 190;

  return (
    <div
      ref={ref}
      id="print-area"
      className="bg-white border border-gray-300"
      style={{ width: "210mm", minHeight: "297mm", padding: "10mm", boxSizing: "border-box" }}
    >
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        width="100%"
        style={{ fontFamily: "'Noto Sans Devanagari', sans-serif" }}
      >
        <rect x="0" y="0" width={SVG_W} height={SVG_H} fill="white" stroke="black" strokeWidth="2" />

        <text x={SVG_W / 2} y="26" textAnchor="middle" fontSize="16" fontWeight="bold" fill="black">
          {t.headings.preview}
        </text>
        <line x1="20" y1="36" x2={SVG_W - 20} y2="36" stroke="black" strokeWidth="1" />

        <polygon
          points={polyStr}
          fill="#fffde7"
          stroke="black"
          strokeWidth="2.5"
          strokeDasharray={pts.isEmpty ? "6,3" : undefined}
        />

        {north > 0 && (
          <text x={midTop.x} y={midTop.y - 6} textAnchor="middle" fontSize="10" fill="#222">
            {north} {t.units.foot}
          </text>
        )}
        {bNorth && (
          <text x={midTop.x} y={midTop.y - 20} textAnchor="middle" fontSize="9" fill="#555">
            ({bNorth})
          </text>
        )}
        <text x={midTop.x} y={midTop.y - 36} textAnchor="middle" fontSize="10" fontWeight="bold" fill="black">
          {t.map_labels.north}
        </text>

        {south > 0 && (
          <text x={midBottom.x} y={bottomY + 14} textAnchor="middle" fontSize="10" fill="#222">
            {south} {t.units.foot}
          </text>
        )}
        {bSouth && (
          <text x={midBottom.x} y={bottomY + 27} textAnchor="middle" fontSize="9" fill="#555">
            ({bSouth})
          </text>
        )}
        <text x={midBottom.x} y={bottomY + 42} textAnchor="middle" fontSize="10" fontWeight="bold" fill="black">
          {t.map_labels.south}
        </text>

        {west > 0 && (
          <text
            x={midLeft.x - 6}
            y={midLeft.y}
            textAnchor="end"
            fontSize="10"
            fill="#222"
          >
            {west} {t.units.foot}
          </text>
        )}
        {bWest && (
          <text
            x={midLeft.x - 6}
            y={midLeft.y + 13}
            textAnchor="end"
            fontSize="9"
            fill="#555"
          >
            ({bWest})
          </text>
        )}
        <text
          x={PLOT_X - 16}
          y={midLeft.y}
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="black"
          transform={`rotate(-90, ${PLOT_X - 16}, ${midLeft.y})`}
        >
          {t.map_labels.west}
        </text>

        {east > 0 && (
          <text
            x={midRight.x + 6}
            y={midRight.y}
            textAnchor="start"
            fontSize="10"
            fill="#222"
          >
            {east} {t.units.foot}
          </text>
        )}
        {bEast && (
          <text
            x={midRight.x + 6}
            y={midRight.y + 13}
            textAnchor="start"
            fontSize="9"
            fill="#555"
          >
            ({bEast})
          </text>
        )}
        <text
          x={PLOT_X + PLOT_W + 16}
          y={midRight.y}
          textAnchor="middle"
          fontSize="10"
          fontWeight="bold"
          fill="black"
          transform={`rotate(90, ${PLOT_X + PLOT_W + 16}, ${midRight.y})`}
        >
          {t.map_labels.east}
        </text>

        <text x={polyCx} y={polyCy - 18} textAnchor="middle" fontSize="9" fill="#333">
          {t.labels.buyer_prefix}: {buyerName}
        </text>
        <text x={polyCx} y={polyCy - 5} textAnchor="middle" fontSize="9" fill="#333">
          {t.labels.seller_prefix}: {sellerName}
        </text>
        {khasraNo && (
          <text x={polyCx} y={polyCy + 8} textAnchor="middle" fontSize="9" fill="#333">
            {t.labels.khasra_prefix}: {khasraNo}
          </text>
        )}
        {location && (
          <text x={polyCx} y={polyCy + 21} textAnchor="middle" fontSize="8" fill="#555">
            {location}
          </text>
        )}

        <NorthArrow x={SVG_W - 50} y={PLOT_Y + 30} size={34} label={t.map_labels.north} />

        <line x1="20" y1={FOOTER_Y} x2={SVG_W - 20} y2={FOOTER_Y} stroke="black" strokeWidth="1" />

        <text x="30" y={FOOTER_Y + 18} fontSize="10" fill="black" fontWeight="bold">
          {t.map_labels.area}:
        </text>
        {calculations.areaSqFt > 0 ? (
          <>
            <text x="30" y={FOOTER_Y + 33} fontSize="10" fill="black">
              {calculations.areaSqFt.toFixed(2)} {t.map_labels.sq_ft}
            </text>
            <text x="30" y={FOOTER_Y + 48} fontSize="10" fill="black">
              {calculations.areaSqYard.toFixed(2)} {t.map_labels.sq_yard}
            </text>
          </>
        ) : (
          <text x="30" y={FOOTER_Y + 33} fontSize="9" fill="#888">
            {t.labels.dash}
          </text>
        )}

        {scaleVal !== null && (
          <text x="30" y={FOOTER_Y + 66} fontSize="9" fill="#555">
            {t.map_labels.scale}: 1 {t.units.inch} = {scaleVal} {t.units.foot} ({t.labels.estimated})
          </text>
        )}

        <text x="30" y={FOOTER_Y + 82} fontSize="8" fill="#777">
          {t.disclaimers.area_note}
        </text>
        <text x="30" y={FOOTER_Y + 95} fontSize="8" fill="#777">
          {t.disclaimers.legal_note}
        </text>

        <line x1={SVG_W / 2} y1={FOOTER_Y} x2={SVG_W / 2} y2={SVG_H - 15} stroke="#ccc" strokeWidth="0.5" />

        <text x={SVG_W / 2 + 15} y={FOOTER_Y + 18} fontSize="10" fill="black" fontWeight="bold">
          {t.map_labels.signature}
        </text>
        {dName && (
          <text x={SVG_W / 2 + 15} y={FOOTER_Y + 33} fontSize="9" fill="#333">
            {t.labels.name_prefix}: {dName}
          </text>
        )}
        {dMobile && (
          <text x={SVG_W / 2 + 15} y={FOOTER_Y + 47} fontSize="9" fill="#333">
            {t.labels.mobile_prefix}: {dMobile}
          </text>
        )}
        {dLicense && (
          <text x={SVG_W / 2 + 15} y={FOOTER_Y + 61} fontSize="9" fill="#333">
            {t.labels.license_prefix}: {dLicense}
          </text>
        )}

        {data.signature ? (
          <image
            href={data.signature}
            x={SVG_W / 2 + 15}
            y={FOOTER_Y + 72}
            width="140"
            height="60"
            preserveAspectRatio="xMidYMid meet"
          />
        ) : (
          <rect
            x={SVG_W / 2 + 15}
            y={FOOTER_Y + 72}
            width="140"
            height="60"
            fill="none"
            stroke="#aaa"
            strokeDasharray="4,2"
          />
        )}
      </svg>
    </div>
  );
});

NakshaPreview.displayName = "NakshaPreview";
export default NakshaPreview;
