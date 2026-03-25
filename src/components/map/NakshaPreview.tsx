import { forwardRef } from "react";
import type { NakshaData, CalculatedValues } from "../../types/naksha";
import NorthArrow from "./NorthArrow";
import hindiTerms from "../../data/hindi_terms.json";

interface Props {
  data: NakshaData;
  calculations: CalculatedValues;
  signatureImage: string;
}

const NakshaPreview = forwardRef<HTMLDivElement, Props>(
  ({ data, calculations, signatureImage }, ref) => {
    const t = hindiTerms;

    const svgW = 540;
    const svgH = 680;

    const plotX = 80;
    const plotY = 100;
    const plotW = 360;
    const plotH = 300;

    const north = typeof data.dimensions.northLen === "number" ? data.dimensions.northLen : 0;
    const south = typeof data.dimensions.southLen === "number" ? data.dimensions.southLen : 0;
    const east = typeof data.dimensions.eastWidth === "number" ? data.dimensions.eastWidth : 0;
    const west = typeof data.dimensions.westWidth === "number" ? data.dimensions.westWidth : 0;

    const maxDim = Math.max(north, south, east, west, 1);
    const scaleVal = Math.ceil(maxDim / 10) * 10;

    const getPlotPoints = () => {
      const scaleX = plotW / Math.max(north, south, 1);
      const scaleY = plotH / Math.max(east, west, 1);
      const sc = Math.min(scaleX, scaleY, (plotW / maxDim) * 0.9);

      const nw = north * sc;
      const sw = south * sc;
      const eh = east * sc;
      const wh = west * sc;

      const maxW = Math.max(nw, sw);
      const maxH = Math.max(eh, wh);
      const cx = plotX + plotW / 2;
      const cy = plotY + plotH / 2;

      const x0 = cx - maxW / 2;
      const y0 = cy - maxH / 2;

      return {
        tl: { x: x0, y: y0 },
        tr: { x: x0 + nw, y: y0 },
        br: { x: x0 + sw, y: y0 + eh },
        bl: { x: x0, y: y0 + wh },
        nw, sw, eh, wh, maxW, maxH, x0, y0, cx, cy, sc,
      };
    };

    const pts = getPlotPoints();
    const polyStr = `${pts.tl.x},${pts.tl.y} ${pts.tr.x},${pts.tr.y} ${pts.br.x},${pts.br.y} ${pts.bl.x},${pts.bl.y}`;

    const midTop = { x: (pts.tl.x + pts.tr.x) / 2, y: pts.tl.y };
    const midBottom = { x: (pts.bl.x + pts.br.x) / 2, y: (pts.bl.y + pts.br.y) / 2 };
    const midLeft = { x: pts.tl.x, y: (pts.tl.y + pts.bl.y) / 2 };
    const midRight = { x: pts.tr.x, y: (pts.tr.y + pts.br.y) / 2 };

    const cx = (pts.tl.x + pts.tr.x + pts.br.x + pts.bl.x) / 4;
    const cy = (pts.tl.y + pts.tr.y + pts.br.y + pts.bl.y) / 4;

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
              {north} फुट
            </text>
          )}
          {south > 0 && (
            <text x={midBottom.x} y={midBottom.y + 14} textAnchor="middle" fontSize="10" fill="#333">
              {south} फुट
            </text>
          )}
          {west > 0 && (
            <text x={midLeft.x - 8} y={midLeft.y} textAnchor="end" fontSize="10" fill="#333">
              {west} फुट
            </text>
          )}
          {east > 0 && (
            <text x={midRight.x + 8} y={midRight.y} textAnchor="start" fontSize="10" fill="#333">
              {east} फुट
            </text>
          )}

          {data.boundaries.north && (
            <text x={midTop.x} y={midTop.y - 22} textAnchor="middle" fontSize="9" fill="#666">
              ({data.boundaries.north})
            </text>
          )}
          {data.boundaries.south && (
            <text x={midBottom.x} y={midBottom.y + 28} textAnchor="middle" fontSize="9" fill="#666">
              ({data.boundaries.south})
            </text>
          )}
          {data.boundaries.west && (
            <text x={midLeft.x - 8} y={midLeft.y + 14} textAnchor="end" fontSize="9" fill="#666">
              ({data.boundaries.west})
            </text>
          )}
          {data.boundaries.east && (
            <text x={midRight.x + 8} y={midRight.y + 14} textAnchor="start" fontSize="9" fill="#666">
              ({data.boundaries.east})
            </text>
          )}

          <text x={cx} y={cy - 20} textAnchor="middle" fontSize="9" fill="#444">
            {t.labels.buyer_prefix}: {data.property.buyerName || "—"}
          </text>
          <text x={cx} y={cy - 6} textAnchor="middle" fontSize="9" fill="#444">
            {t.labels.seller_prefix}: {data.property.sellerName || "—"}
          </text>
          {data.property.khasraNo && (
            <text x={cx} y={cy + 8} textAnchor="middle" fontSize="9" fill="#444">
              {t.labels.khasra_prefix}: {data.property.khasraNo}
            </text>
          )}
          {data.property.location && (
            <text x={cx} y={cy + 22} textAnchor="middle" fontSize="8" fill="#666">
              {data.property.location}
            </text>
          )}

          <text x={midTop.x} y={plotY - 10} textAnchor="middle" fontSize="10" fontWeight="bold" fill="black">
            उत्तर
          </text>
          <text x={midBottom.x} y={plotY + plotH + 30} textAnchor="middle" fontSize="10" fontWeight="bold" fill="black">
            दक्षिण
          </text>
          <text x={plotX - 20} y={plotY + plotH / 2} textAnchor="middle" fontSize="10" fontWeight="bold" fill="black" transform={`rotate(-90, ${plotX - 20}, ${plotY + plotH / 2})`}>
            पश्चिम
          </text>
          <text x={plotX + plotW + 20} y={plotY + plotH / 2} textAnchor="middle" fontSize="10" fontWeight="bold" fill="black" transform={`rotate(90, ${plotX + plotW + 20}, ${plotY + plotH / 2})`}>
            पूर्व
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

          <text x="30" y={svgH - 110} fontSize="9" fill="#666">
            {t.map_labels.scale}: 1 इंच = {scaleVal} फुट ({t.labels.estimated})
          </text>

          <text x="30" y={svgH - 85} fontSize="9" fill="#555">
            {t.disclaimers.area_note}
          </text>
          <text x="30" y={svgH - 72} fontSize="9" fill="#555">
            {t.disclaimers.legal_note}
          </text>

          <line x1={svgW / 2} y1={svgH - 180} x2={svgW / 2} y2={svgH - 20} stroke="#ccc" strokeWidth="0.5" />

          <text x={svgW / 2 + 15} y={svgH - 160} fontSize="10" fill="black" fontWeight="bold">
            {t.map_labels.signature}
          </text>
          {data.draftsman.name && (
            <text x={svgW / 2 + 15} y={svgH - 145} fontSize="9" fill="#444">
              नाम: {data.draftsman.name}
            </text>
          )}
          {data.draftsman.mobile && (
            <text x={svgW / 2 + 15} y={svgH - 130} fontSize="9" fill="#444">
              मोबाइल: {data.draftsman.mobile}
            </text>
          )}
          {data.draftsman.license && (
            <text x={svgW / 2 + 15} y={svgH - 115} fontSize="9" fill="#444">
              लाइसेंस: {data.draftsman.license}
            </text>
          )}

          {signatureImage ? (
            <image
              href={signatureImage}
              x={svgW / 2 + 15}
              y={svgH - 105}
              width="130"
              height="55"
              preserveAspectRatio="xMidYMid meet"
            />
          ) : (
            <rect
              x={svgW / 2 + 15}
              y={svgH - 105}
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
